from repositories.settings_repo import (
    SettingsRepository
)


def get_all_settings():

    repo = SettingsRepository()

    settings = repo.get_all()

    repo.close()

    return settings


def update_settings(
    settings_data: dict
):

    repo = SettingsRepository()

    for key, value in settings_data.items():

        if value is not None:

            repo.update(
                key,
                value
            )

    settings = repo.get_all()

    repo.close()

    return settings
