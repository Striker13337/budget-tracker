"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CreateTransactionSchema, CreateTransactionSchemaType } from "@/schema/transaction";
import { ReactNode } from "react";
import React from 'react'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import CategoryPicker from "./CategoryPicker";

interface Props {
  trigger: ReactNode;
  type: TransactionType;
}

function CreateTransactionDialog({ trigger, type }: Props) {
  const form = useForm<z.input<typeof CreateTransactionSchema>, unknown, z.output<typeof CreateTransactionSchema>>({
    resolver: zodResolver(CreateTransactionSchema),
    defaultValues: {
      type,
      date: new Date(),
      amount: 0,
      category: "",
      description: ""
    }
  });
  // type CreateTransactionForm = z.infer<typeof CreateTransactionSchema>;
  // const form = useForm<CreateTransactionForm>({
  //   resolver: zodResolver(CreateTransactionSchema),
  //   defaultValues: {
  //     type,
  //     date: new Date(),
  //     amount: 0,
  //     category: "",
  //     description: ""
  //   }
  // });

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Create a new {" "}
            <span className={cn("m-1", type === "income" ? "text-emerald-500" : "text-rose-500")}>
              {type}
            </span>
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => {
            console.log(data)
          })}
            className="space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Desciption
                  </FormLabel>
                  <FormControl>
                    <Input defaultValue={""} {...field} />

                  </FormControl>
                  <FormDescription>
                    Transaction description (optional)
                  </FormDescription>
                </FormItem>
              )}>
            </FormField>

            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Amount
                  </FormLabel>
                  <FormControl>
                    <Input defaultValue={0} type="number" />

                  </FormControl>
                  <FormDescription>
                    Transaction amount (required)
                  </FormDescription>
                </FormItem>
              )}>
            </FormField>
            <div className="flex flex-row items-center justify-between gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem >
                    <div className="flex flex-row gap-4">
                      <FormLabel>
                        Category
                      </FormLabel>
                      <FormControl>

                        <CategoryPicker type={type} />

                      </FormControl>
                    </div>
                    <FormDescription>
                      Select a category for this transaction
                    </FormDescription>
                  </FormItem>
                )}>
              </FormField>
            </div>
          </form>
        </Form>
      </DialogContent >
    </Dialog >
  )
}

export default CreateTransactionDialog