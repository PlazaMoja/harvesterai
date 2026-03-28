'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { mockFarmer, mockCrops } from "@/lib/placeholder-data"
import { useToast } from "@/hooks/use-toast"
import { Send } from "lucide-react"

const feedbackFormSchema = z.object({
  farmId: z.string({ required_error: "Please select a farm." }),
  cropId: z.string({ required_error: "Please select a crop." }),
  actualYieldTons: z.coerce.number().min(0, "Yield must be a positive number."),
  cropPerformanceRating: z.array(z.number()).min(1).max(1),
  notes: z.string().max(500, "Notes cannot exceed 500 characters.").optional(),
})

type FeedbackFormValues = z.infer<typeof feedbackFormSchema>

export default function FeedbackPage() {
  const { toast } = useToast()

  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      cropPerformanceRating: [3],
    },
  })

  function onSubmit(data: FeedbackFormValues) {
    console.log(data)
    toast({
      title: "Feedback Submitted!",
      description: `Thank you for your feedback on the ${mockCrops.find(c => c.cropId.toString() === data.cropId)?.name} crop.`,
    })
    form.reset()
    form.setValue("cropPerformanceRating", [3]);
  }

  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Submit Feedback
        </h2>
        <p className="text-muted-foreground">
          Help us improve our AI models by providing feedback on your crop performance.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Crop Performance Feedback Form</CardTitle>
          <CardDescription>Your input is valuable for refining future predictions and recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="farmId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Farm</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a farm" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {mockFarmer.farms.map(farm => (
                             <SelectItem key={farm.farmId} value={farm.farmId.toString()}>
                               {farm.location.split(',')[0]} Farm
                             </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="cropId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a crop" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {mockCrops.map(crop => (
                             <SelectItem key={crop.cropId} value={crop.cropId.toString()}>
                               {crop.name}
                             </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

               <FormField
                control={form.control}
                name="actualYieldTons"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Actual Yield (in Tons)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 120" {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the total yield you harvested for this crop.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                  control={form.control}
                  name="cropPerformanceRating"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Crop Performance Rating: {field.value}/5</FormLabel>
                      <FormControl>
                        <Slider
                          min={1}
                          max={5}
                          step={1}
                          defaultValue={field.value}
                          onValueChange={(value) => field.onChange(value)}
                        />
                      </FormControl>
                      <FormDescription>
                        Rate the overall performance of this crop from 1 (Poor) to 5 (Excellent).
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Additional Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about any unexpected challenges, successes, or observations..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Any extra details can help our AI learn.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">
                <Send className="mr-2 h-4 w-4" />
                Submit Feedback
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
