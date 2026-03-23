from __future__ import annotations

from aiogram.types import InlineKeyboardButton, InlineKeyboardMarkup


def main_keyboard(*, channel_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        inline_keyboard=[
            [
                InlineKeyboardButton(text="Подписаться на канал", url=channel_url),
            ],
            [
                InlineKeyboardButton(text="Проверить подписку", callback_data="check_sub"),
            ],
        ]
    )


def recheck_keyboard(*, channel_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        inline_keyboard=[
            [
                InlineKeyboardButton(text="Подписаться на канал", url=channel_url),
            ],
            [
                InlineKeyboardButton(text="Проверить снова", callback_data="check_sub"),
            ],
        ]
    )

