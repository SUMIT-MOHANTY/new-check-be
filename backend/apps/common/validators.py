"""Utility validators used across the project."""

def validate_non_empty(value: str) -> bool:
    """Return True if the given string is not empty or whitespace."""
    return bool(value and value.strip())

