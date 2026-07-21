"""Simple pagination helper."""

class SimplePaginator:
    """Paginate a list of items.

    Example:
        paginator = SimplePaginator(items, page_size=10)
        page_items = paginator.get_page(1)
    """
    def __init__(self, items, page_size: int = 10):
        self.items = list(items)
        self.page_size = max(1, page_size)

    def get_page(self, page_number: int):
        start = (page_number - 1) * self.page_size
        end = start + self.page_size
        return self.items[start:end]

