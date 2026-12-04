import { useEffect, useState, type FormEvent } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import type { SleepQuality } from "@/types/types";

export type FormInput = {
  heartRate: number;
  spO2: number;
  temperature: number;
  sleep: number;
  // sleepQuality: SleepQuality;
};

export default function AddVitalsModal() {
  const [isSavingData, setIsSavingData] = useState<boolean>(false);
  const [open, setOpen] = useState(false);
  const [curretStep, setCurrentStep] = useState<
    | "gettingDataFromSensor"
    | "dataReceived"
    | "sendingDataToBackend"
    | "dataSaved"
  >("gettingDataFromSensor");

  const [formData, setFormData] = useState<FormInput>({
    heartRate: 0,
    spO2: 0,
    temperature: 0,
    sleep: 0,
  });

  const resetForm = () => {
    setFormData({
      heartRate: 0,
      spO2: 0,
      temperature: 0,
      sleep: 0,
    });
    setCurrentStep("gettingDataFromSensor");
    setIsSavingData(false);
  };

  const gettingVitalsData = async () => {
    setCurrentStep("gettingDataFromSensor");
    resetForm();

    const response = await fetch("/api/sensorData", {
      method: "GET",
    });

    const data: {
      heartRate: number;
      spO2: number;
      temperature: number;
    } = await response.json();
    setFormData((prev) => {
      return {
        ...prev,
        heartRate: data.heartRate,
        temperature: data.temperature,
        spO2: data.spO2,
      };
    });

    setCurrentStep("dataReceived");
  };

  const saveData = async () => {
    setIsSavingData(true);

    const response = await fetch("/api/saveVitals", {
      method: "POST",
      body: JSON.stringify(formData),
    });
    setTimeout(() => {
      toast.success("Vitals has been saved.");
      resetForm();
      window.location.reload();
      setOpen(false);
    }, 2000);
  };

  useEffect(() => {
    if (open) {
      gettingVitalsData();
    }
  }, [open]);

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen === false) {
      // Reset state when closing
      resetForm();
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.sleep === 0) {
      toast.info("You must fill sleep hours");
      return;
    }
    saveData();
  };
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Vitals
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Vitals</DialogTitle>
          <DialogDescription>add your vitals for today</DialogDescription>
        </DialogHeader>
        <div>
          {curretStep === "gettingDataFromSensor" ? (
            <div className="flex flex-col items-center justify-center gap-4 py-12">
              <Loader2 className="text-primary h-8 w-8 animate-spin" />
              <p className="text-muted-foreground text-sm">
                Fetching vitals data...
              </p>
            </div>
          ) : curretStep === "dataReceived" ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <div className="space-y-1">
                  <p className="text-foreground">
                    Heart Rate: {formData.heartRate}
                  </p>
                  <p className="text-foreground">
                    Temperature: {formData.temperature}
                  </p>
                  <p className="text-foreground">SpO2: {formData.spO2}</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-foreground">Enter your sleep</p>
                <div className="space-y-2">
                  <Label htmlFor="sleep">Sleep Hours</Label>
                  <Input
                    id="sleep"
                    type="number"
                    min={0}
                    max={24}
                    step={0.5}
                    value={formData.sleep}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        sleep: Number(e.target.value),
                      }));
                    }}
                    className="w-full"
                    disabled={isSavingData}
                  />
                </div>
                {/* <div className="space-y-2">
                  <Label htmlFor="sleep-quality">Sleep Quality</Label>
                  <Select
                    value={formData.sleepQuality}
                    onValueChange={(value) => {
                      setFormData((prev) => ({
                        ...prev,
                        sleepQuality: value as SleepQuality,
                      }));
                    }}
                    disabled={isSavingData}
                  >
                    <SelectTrigger id="sleep-quality" className="w-full">
                      <SelectValue placeholder="Select quality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="POOR">Poor</SelectItem>
                      <SelectItem value="FAIR">Fair</SelectItem>
                      <SelectItem value="GOOD">Good</SelectItem>
                      <SelectItem value="EXCELENT">Excellent</SelectItem>
                    </SelectContent>
                  </Select>
                </div> */}
              </div>
              <Button disabled={isSavingData} type="submit">
                {isSavingData ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save data"
                )}
              </Button>
            </form>
          ) : (
            <p>Vitals data has been saved</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
