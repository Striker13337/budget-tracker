"use client"

import React from 'react'
import { TransactionType } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";
import { Category } from "@prisma/client";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Command, CommandInput } from "@/components/ui/command";

interface Props {
  type: TransactionType;
}

function CategoryPicker({ type }): Props {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("");

  const categoriesQuery = useQuery({
    queryKey: ["categories", type],
    queryFn: () =>
      fetch(`/api/categories?type=${type}`).then((res) => res.json())
  });

  const selectedCategory = categoriesQuery.data?.find((category: Category) => category.name === value)

  return (
    <Popover>
      <PopoverTrigger>
        <Button>
          {selectedCategory ? (<CartegoryRow category={selectedCategory} />) : ("select category")}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command onSubmit={e => [e.preventDefault]}>
          <CommandInput />
        </Command>

      </PopoverContent>
    </Popover>
  )
}

export default CategoryPicker

function CartegoryRow({ category }: { category: Category }) {
  return (
    <div className="flex items-center gap-2">
      <span role="img">{category.icon}</span>
      <span>{category.name}</span>
    </div>
  )
}