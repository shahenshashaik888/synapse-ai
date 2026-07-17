from repositories.base import BaseRepository

class AnalyticsRepository(BaseRepository):

    def log_event(self, event_type: str, score: float = None, metadata_str: str = None):
        self.cursor.execute('''
            INSERT INTO analytics_log (event_type, score, metadata)
            VALUES (?, ?, ?)
        ''', (event_type, score, metadata_str))
        self.commit()

    def get_history_by_event(self, event_type: str):
        self.cursor.execute(
            "SELECT timestamp, score FROM analytics_log WHERE event_type = ? AND score IS NOT NULL ORDER BY timestamp ASC",
            (event_type,)
        )
        return self.cursor.fetchall()
