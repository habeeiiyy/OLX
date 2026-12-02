from django.contrib import admin
from django.http import JsonResponse
from django.urls import path, include


def api_root(request):
    return JsonResponse({
        "status": "ok",
        "endpoints": {
            "admin": "/admin/",
            "api": "/api/",
        },
    })


urlpatterns = [
    path("", api_root, name="root"),
    path("admin/", admin.site.urls),

    path("api/", include("products.urls")),
]