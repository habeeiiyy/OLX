from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    BasePermission,
)
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
)
from .auth_serializers import EmailLoginSerializer
from .models import Product
from .serializers import ProductSerializer
from django.db import transaction

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import serializers

class IsSellerOrReadOnly(BasePermission):

    def has_object_permission(self, request, view, obj):

        if request.method in ["GET", "HEAD", "OPTIONS"]:
            return True

        return obj.seller == request.user


class ProductViewSet(ModelViewSet):

    serializer_class = ProductSerializer

    def get_queryset(self):
        queryset = Product.objects.filter(is_sold=False)

        category = self.request.query_params.get("category")
        min_price = self.request.query_params.get("min_price")
        max_price = self.request.query_params.get("max_price")

        if category:
            queryset = queryset.filter(category__iexact=category)

        if min_price:
            queryset = queryset.filter(price__gte=min_price)

        if max_price:
            queryset = queryset.filter(price__lte=max_price)

        return queryset

    def get_permissions(self):

        if self.action in ["list", "retrieve"]:
            return [AllowAny()]

        return [IsAuthenticated(), IsSellerOrReadOnly()]

    def perform_create(self, serializer):

        serializer.save(seller=self.request.user)


class CheckoutSerializer(serializers.Serializer):

    product_ids = serializers.ListField(
        child=serializers.IntegerField(),
        allow_empty=False
    )


class CheckoutView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        product_ids = set(serializer.validated_data["product_ids"])

        with transaction.atomic():

            products = Product.objects.select_for_update().filter(
                id__in=product_ids,
                is_sold=False
            )

            if products.count() != len(product_ids):
                raise serializers.ValidationError({
                    "product_ids": "Some products are unavailable."
                })

            products.update(is_sold=True)

        return Response(
            {"message": "Checkout successful!"},
            status=status.HTTP_200_OK
        )

class EmailLoginView(TokenObtainPairView):

    serializer_class = EmailLoginSerializer