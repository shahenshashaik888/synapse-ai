from core.db import get_connection

class BaseRepository:
    """
    Base repository pattern to abstract raw database connections.
    This ensures that future migration to PostgreSQL via SQLAlchemy is seamless,
    as business logic relies on these repository methods, not raw SQL queries.
    """
    def __init__(self):
        self.conn = get_connection()
        self.cursor = self.conn.cursor()

    def commit(self):
        self.conn.commit()

    def close(self):
        self.conn.close()
