from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CheckoutView
from .views import ProductViewSet
from .views import EmailLoginView
from rest_framework_simplejwt.views import TokenRefreshView
router = DefaultRouter()

router.register(
    "products",
    ProductViewSet,
    basename="products")

urlpatterns = [

    path("auth/login/", EmailLoginView.as_view()),
    path("auth/token/refresh/", TokenRefreshView.as_view()),

    path("checkout/", CheckoutView.as_view()),
    path("", include(router.urls)),
]