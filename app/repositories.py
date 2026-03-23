from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import User, SubscriptionCheck, SubscriptionStatus


async def upsert_user_from_telegram(
    db: AsyncSession,
    *,
    telegram_user_id: int,
    username: Optional[str] = None,
    first_name: Optional[str] = None,
    source_channel: str,
) -> User:
    """Find a user by telegram_user_id or create a new one."""
    stmt = select(User).where(User.telegram_user_id == telegram_user_id)
    result = await db.execute(stmt)
    user = result.scalar_one_or_none()

    if user:
        # Update existing user data
        user.username = username
        user.first_name = first_name
        # Note: we don't necessarily update source_channel if it's already set
    else:
        user = User(
            telegram_user_id=telegram_user_id,
            username=username,
            first_name=first_name,
            source_channel=source_channel,
            subscription_status=SubscriptionStatus.unknown,
        )
        db.add(user)

    return user


async def record_check(
    db: AsyncSession,
    *,
    user: User,
    channel: str,
    status: SubscriptionStatus,
    raw_chat_member_status: Optional[str] = None,
    error: Optional[str] = None,
) -> SubscriptionCheck:
    """Record a subscription check attempt and update user status."""
    check = SubscriptionCheck(
        user=user,
        channel=channel,
        status=status,
        raw_chat_member_status=raw_chat_member_status,
        error=error,
    )
    db.add(check)

    # Update user's aggregate status
    user.subscription_status = status
    user.last_checked_at = datetime.now()
    user.last_error = error

    return check
