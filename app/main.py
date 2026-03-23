import asyncio
import logging
from contextlib import asynccontextmanager

from aiogram import Bot, Dispatcher
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from app.bot.handlers import setup_bot
from app.bot.middlewares import DbSessionMiddleware
from app.config import settings
from app.db import engine, Base, SessionLocal


# Setup logging
logging.basicConfig(level=settings.log_level)
logger = logging.getLogger(__name__)


# Initialize Bot and Dispatcher
bot = Bot(token=settings.telegram_bot_token)
dp = Dispatcher()
dp.update.middleware(DbSessionMiddleware())
setup_bot(dp)


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create tables if they don't exist
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    # Start bot polling in background if configured
    if settings.telegram_use_polling:
        logger.info("Starting Telegram bot polling...")
        asyncio.create_task(dp.start_polling(bot))

    yield

    # Cleanup
    await bot.session.close()


app = FastAPI(lifespan=lifespan)

# Mount static files and templates
app.mount("/static", StaticFiles(directory="app/web/static"), name="static")
templates = Jinja2Templates(directory="app/web/templates")


@app.get("/")
async def root():
    return {"status": "ok", "message": "Hotline Finance MVP API"}


@app.get("/health")
async def health():
    return {"status": "healthy"}
