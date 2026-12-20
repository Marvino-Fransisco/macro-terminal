import { type UnitOfWork } from "@/shared-kernel/application/contracts/outbound/unit-of-work";
import { AsyncLocalStorage } from "async_hooks";
import {
  type Database,
  type DatabaseContext,
  type Transaction,
} from "./supabase/supabase.connection";

const als = new AsyncLocalStorage<Transaction>();

export function createDrizzleUnitOfWork(db: Database): UnitOfWork {
  return {
    async runAsync<T>(work: () => Promise<T>): Promise<T> {
      return getConnection(db).transaction(async (tx) => {
        return als.run(tx, () => work());
      });
    },
  };
}

export function getConnection(db: Database): DatabaseContext {
  return als.getStore() ?? db;
}
