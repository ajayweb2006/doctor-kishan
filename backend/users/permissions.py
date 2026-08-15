from rest_framework import permissions

class IsAdminUserRole(permissions.BasePermission):
    """
    Permission check for Admin role or Django superuser.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and (request.user.role == 'admin' or request.user.is_staff or request.user.is_superuser))

class IsHealthcareProvider(permissions.BasePermission):
    """
    Permission check for Healthcare Provider role or Admin.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and (request.user.role in ['provider', 'admin'] or request.user.is_staff or request.user.is_superuser))
