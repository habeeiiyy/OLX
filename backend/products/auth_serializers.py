from django.contrib.auth import authenticate, get_user_model

from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed

from rest_framework_simplejwt.tokens import RefreshToken


class EmailLoginSerializer(serializers.Serializer):

    email = serializers.EmailField()

    password = serializers.CharField(write_only=True)

    def validate(self, attrs):

        User = get_user_model()

        try:
            matched_user = User.objects.get(
                email__iexact=attrs["email"]
            )
        except User.DoesNotExist:
            raise AuthenticationFailed(
                "Invalid email or password."
            )

        user = authenticate(
            request=self.context.get("request"),
            username=matched_user.get_username(),
            password=attrs["password"]
        )

        if user is None or not user.is_active:
            raise AuthenticationFailed(
                "Invalid email or password."
            )

        refresh = RefreshToken.for_user(user)

        return {
            "access": str(refresh.access_token),
            "refresh": str(refresh),
            "user": {
                "id": user.id,
                "email": user.email,
                "username": user.get_username()
            }
        }