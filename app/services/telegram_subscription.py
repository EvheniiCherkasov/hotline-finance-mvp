from __future__ import annotations

from dataclasses import dataclass
from typing import Optional

from aiogram import Bot
from aiogram.exceptions import TelegramBadRequest, TelegramForbiddenError, TelegramNotFound

from app.models import SubscriptionStatus


@dataclass(frozen=True)
class SubscriptionCheckResult:
    status: SubscriptionStatus
    raw_chat_member_status: Optional[str]
    error: Optional[str]


SUBSCRIBED_STATUSES = {"member", "administrator", "creator"}
NOT_SUBSCRIBED_STATUSES = {"left", "kicked"}


async def check_subscription(bot: Bot, *, channel: str, user_id: int) -> SubscriptionCheckResult:
    """
    Uses Telegram Bot API getChatMember. This is only guaranteed to work if the bot is an admin in the channel.
    """
    try:
        cm = await bot.get_chat_member(chat_id=channel, user_id=user_id)
        raw = getattr(cm, "status", None)
        if raw in SUBSCRIBED_STATUSES:
            return SubscriptionCheckResult(SubscriptionStatus.subscribed, raw, None)
        if raw in NOT_SUBSCRIBED_STATUSES:
            return SubscriptionCheckResult(SubscriptionStatus.not_subscribed, raw, None)
        # restricted / unknown types should not be forced to not_subscribed
        return SubscriptionCheckResult(SubscriptionStatus.unknown, raw, None)
    except (TelegramForbiddenError, TelegramNotFound) as e:
        return SubscriptionCheckResult(
            SubscriptionStatus.unknown,
            None,
            f"Telegram does not allow checking membership for this channel/bot. {type(e).__name__}: {e}",
        )
    except TelegramBadRequest as e:
        # Typical: "user not found" (never started bot), "chat not found" (bad channel id/username)
        msg = str(e)
        if "user not found" in msg.lower():
            return SubscriptionCheckResult(SubscriptionStatus.not_subscribed, None, "User not found in Telegram context")
        if "chat not found" in msg.lower():
            return SubscriptionCheckResult(SubscriptionStatus.unknown, None, "Channel not found or bot has no access")
        return SubscriptionCheckResult(SubscriptionStatus.unknown, None, f"BadRequest: {e}")
    except Exception as e:  # noqa: BLE001
        return SubscriptionCheckResult(SubscriptionStatus.unknown, None, f"Unexpected error: {type(e).__name__}: {e}")

