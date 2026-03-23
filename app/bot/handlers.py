from __future__ import annotations

from typing import Optional

from aiogram import Bot, Dispatcher, F
from aiogram.filters import CommandStart
from aiogram.types import CallbackQuery, Message
from sqlalchemy.ext.asyncio import AsyncSession

from app.bot.keyboards import main_keyboard, recheck_keyboard
from app.bot.texts import NOT_SUBSCRIBED, SUBSCRIBED, UNKNOWN_ERROR, WELCOME
from app.config import settings
from app.repositories import record_check, upsert_user_from_telegram
from app.services.telegram_subscription import check_subscription


def _channel_url(channel: str) -> str:
    if channel.startswith("@"):
        return f"https://t.me/{channel[1:]}"
    # numeric chat_id: no direct link; best-effort fallback to base url
    return "https://t.me/"


def setup_bot(dp: Dispatcher) -> None:
    @dp.message(CommandStart())
    async def start(m: Message, bot: Bot, db: AsyncSession) -> None:
        if m.from_user is None:
            return
        await upsert_user_from_telegram(
            db,
            telegram_user_id=m.from_user.id,
            username=m.from_user.username,
            first_name=m.from_user.first_name,
            source_channel=settings.telegram_required_channel,
        )
        await db.commit()

        await m.answer(
            WELCOME,
            reply_markup=main_keyboard(channel_url=_channel_url(settings.telegram_required_channel)),
        )

    @dp.callback_query(F.data == "check_sub")
    async def check_sub(cq: CallbackQuery, bot: Bot, db: AsyncSession) -> None:
        if cq.from_user is None:
            return

        user = await upsert_user_from_telegram(
            db,
            telegram_user_id=cq.from_user.id,
            username=cq.from_user.username,
            first_name=cq.from_user.first_name,
            source_channel=settings.telegram_required_channel,
        )

        res = await check_subscription(bot, channel=settings.telegram_required_channel, user_id=cq.from_user.id)
        await record_check(
            db,
            user=user,
            channel=settings.telegram_required_channel,
            status=res.status,
            raw_chat_member_status=res.raw_chat_member_status,
            error=res.error,
        )
        await db.commit()

        if res.status.value == "subscribed":
            text = SUBSCRIBED
            kb = main_keyboard(channel_url=_channel_url(settings.telegram_required_channel))
        elif res.status.value == "not_subscribed":
            text = NOT_SUBSCRIBED
            kb = recheck_keyboard(channel_url=_channel_url(settings.telegram_required_channel))
        else:
            text = UNKNOWN_ERROR
            kb = recheck_keyboard(channel_url=_channel_url(settings.telegram_required_channel))

        await cq.answer()
        if cq.message:
            await cq.message.answer(text, reply_markup=kb)

