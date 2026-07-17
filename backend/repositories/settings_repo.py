from repositories.base import BaseRepository

class SettingsRepository(BaseRepository):

    def get_all(self):
        self.cursor.execute('SELECT key, value FROM settings')
        rows = self.cursor.fetchall()
        return {row[0]: row[1] for row in rows}

    def update(self, key: str, value: str):
        self.cursor.execute('''
            INSERT INTO settings (key, value)
            VALUES (?, ?)
            ON CONFLICT(key) DO UPDATE SET value=excluded.value
        ''', (key, str(value)))
        self.commit()
