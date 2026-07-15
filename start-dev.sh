#!/usr/bin/env bash
set -e

PG_HOME="$HOME/pgsql"
export PATH="$PG_HOME/usr/lib/postgresql/16/bin:$PATH"
export LD_LIBRARY_PATH="$PG_HOME/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH"

if ! pg_ctl -D "$PG_HOME/data" status >/dev/null 2>&1; then
  echo "Starting PostgreSQL..."
  pg_ctl -D "$PG_HOME/data" -l "$PG_HOME/logfile" start
  sleep 2
fi

echo "Starting Next.js dev server..."
npm run dev
