"use client";

import { useState } from "react";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";

export function PanicButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handlePanic = () => {
    // In a real app, this would trigger a server action to enforce lockdown.
    console.log("Panic mode activated!");
    toast({
      title: "Panic Mode Activated",
      description: "All non-essential apps and websites have been locked.",
      variant: "destructive",
    });
    setIsOpen(false);
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="gap-2 shadow-md hover:shadow-lg transition-shadow">
          <ShieldAlert className="h-5 w-5" />
          <span className="hidden sm:inline font-bold">Panic Button</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Activate Panic Mode?</AlertDialogTitle>
          <AlertDialogDescription>
            This will immediately lock down all non-essential applications and websites on the child's device. Are you sure you want to proceed?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handlePanic}>Activate</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
