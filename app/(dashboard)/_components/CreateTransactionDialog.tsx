"use client";

import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CreateTransactionSchema, CreateTransactionSchemaType } from "@/schema/transaction";
import { ReactNode, useCallback, useState } from "react";
import React from 'react'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { number, z } from "zod";
import CategoryPicker from "./CategoryPicker";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";
import { PopoverContent } from "@radix-ui/react-popover";
import { Calendar } from "@/components/ui/calendar"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateTransaction } from "../_actions/transactions";
import { toast } from "sonner";
import { DateToUTCDate } from "@/lib/helpers";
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

  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const handleCategoryChange = useCallback((value: string) => {
    form.setValue("category", value)

  }, [form])

  const { mutate, isPending } = useMutation({
    mutationFn: CreateTransaction,
    onSuccess: () => {
      toast.success("Transaction created successfully", {
        id: "create-Transaction"
      });
      form.reset({
        type,
        description: "",
        amount: 0,
        date: new Date(),
        category: undefined,
      });
      queryClient.invalidateQueries({
        queryKey: ["overwiev"],
      });
      setOpen((prev) => !prev);
    }
  });

  const onSubmit = useCallback(
    (values: CreateTransactionSchemaType) => {
      toast.loading("Create transaction...",
        { id: "create-transaction" })

      mutate({
        ...values,
        date: DateToUTCDate(values.date)
      })
    }, [mutate])


  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" >
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Desciption
                  </FormLabel>
                  <FormControl>
                    <Input type="text"  {...field} />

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
                    <Input  type="number" {...field} />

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
                  <FormItem className="flex flex-col" >

                    <FormLabel>
                      Category
                    </FormLabel>
                    <FormControl>

                      <CategoryPicker type={type} onChange={handleCategoryChange} />

                    </FormControl>
                    <FormDescription>
                      Select a category for this transaction
                    </FormDescription>
                  </FormItem>
                )}>
              </FormField>

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">

                    <FormLabel>
                      Transaction date
                    </FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button variant={"outline"}
                            className={cn("w-[200px] pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}>
                            {/**wouldnt compile correctly with coerce 
                               * Changed in schema/transaction.ts
                              */}
                            {field.value ?
                              (format(field.value, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent>
                        <Calendar mode="single" selected={field.value} onSelect={(value) => {
                          if (!value) return;
                          field.onChange(value);

                        }} initialFocus>
                        </Calendar>
                      </PopoverContent>
                    </Popover>

                    <FormDescription>
                      Select a date for this transaction
                    </FormDescription>
                    <FormMessage>

                    </FormMessage>
                  </FormItem>
                )}>
              </FormField>
            </div>
          </form>
        </Form>
        <DialogFooter >
          <DialogClose asChild>
            <Button type="button" variant={"secondary"} onClick={() => {
              form.reset();
            }}>Cancel</Button>

          </DialogClose>
          <Button onClick={form.handleSubmit(onSubmit)} disabled={isPending}>
            {!isPending && "Create"}
            {isPending && <Loader2 className="animate-spin" />}
          </Button>
        </DialogFooter>
      </DialogContent >
    </Dialog >
  )
}

export default CreateTransactionDialog