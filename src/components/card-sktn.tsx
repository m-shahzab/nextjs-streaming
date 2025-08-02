import React from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

export function CardSkeleton() {
  return (
    <Card className="w-full hover:cursor-pointer hover:shadow-md transition-all duration-200 py-7 rounded-[0.5rem] gap-0 ">
      <CardHeader className="p-0">
        <span className="text-6xl text-center h-20">
          <Skeleton className="size-20 mx-auto" />
        </span>
      </CardHeader>
      <CardContent className="p-0 text-center">
        <Skeleton className="h-4 w-3/4 mx-auto" />
      </CardContent>
    </Card>
  );
}
