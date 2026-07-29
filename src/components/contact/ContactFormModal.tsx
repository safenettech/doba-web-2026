"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { contactSchema, ContactSchema } from "./contact-schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import Link from "next/link";

interface Props {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export default function ContactModal({ open, onOpenChange }: Props) {
  const [loading, setLoading] = useState(false);

  const form = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      address: "",
      state: "",
      district: "",
      pinCode: "",
      businessType: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactSchema) {
    setLoading(true);

    try {
      const formData = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (value) {
          formData.append(key, value.toString());
        }
      });

      formData.append(
        "access_key",
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
          "9edde4c4-780f-46ea-b384-65da1157f410",
      );

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        form.reset();
        alert("Thank you! We will contact you soon.");
        onOpenChange?.(false);
      } else {
        alert(data.message || "Something went wrong.");
      }
    } catch (error) {
      alert("Failed to submit form. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          <button className=" rounded-full bg-slate-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800 md:inline-flex" />
        }
      >
        Contact
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] w-[95vw] sm:max-w-5xl overflow-y-auto p-0">
        <div className="grid lg:grid-cols-2  min-h-full">
          {/* LEFT SIDEBAR - Company Address & Info */}
          <div className="relative flex flex-col  justify-between bg-gradient-to-br from-orange-50 to-red-50 p-8 xl:p-10">
            <div>
              <div className="relative h-20 w-20 rounded-full overflow-hidden mx-auto mb-6">
                <Image
                  src="/img/doba_logo.png"
                  alt="Doba Logo"
                  fill
                  sizes="100px"
                  className="object-contain"
                  priority
                />
              </div>

              <h2 className="text-2xl xl:text-3xl font-bold text-gray-900">
                Get in Touch
              </h2>

              <p className="mt-3 text-sm xl:text-base text-muted-foreground leading-relaxed">
                Have questions about our products or services? Reach out to us
                directly or drop your details and we'll get back to you.
              </p>
            </div>

            {/* Address & Contact Information Card */}
            <div className="space-y-4 rounded-xl border bg-white/80 backdrop-blur-sm p-5 text-sm text-gray-700">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-900">Head Office</p>
                  <p className="text-muted-foreground">
                    DoBa Idly & Dosa batter
                    <br />
                    Near Post office
                    <br />
                    Kattangal rd, Mavoor
                    <br />
                    Kozhikode, Kerala - 673661
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-orange-600 shrink-0" />
                <Link href={`tel:+919747543802`}>
                  <span className="text-muted-foreground">+91 9747543802</span>
                </Link>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-orange-600 shrink-0" />
                <span className="text-muted-foreground">
                  support@dobafoods.com
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-orange-600 shrink-0" />
                <span className="text-muted-foreground">
                  Mon - Sat: 9:00 AM - 6:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT FORM CONTAINER */}
          <div className="p-6 sm:p-8">
            <DialogHeader className="mb-6 text-left">
              <DialogTitle className="text-2xl sm:text-3xl font-bold">
                General Enquiry
              </DialogTitle>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Fill in your details and our team will get back to you shortly.
              </p>
            </DialogHeader>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4 sm:space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your full name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="mobile"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mobile</FormLabel>
                        <FormControl>
                          <Input placeholder="9876543210" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="email@example.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="pinCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Pincode</FormLabel>
                        <FormControl>
                          <Input placeholder="Pincode" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>State</FormLabel>
                        <FormControl>
                          <Input placeholder="State" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="district"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>District</FormLabel>
                        <FormControl>
                          <Input placeholder="District" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="businessType"
                    render={({ field }) => (
                      <FormItem className="sm:col-span-2">
                        <FormLabel>Category / Role</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Customer">Customer</SelectItem>
                            <SelectItem value="Retailer">Retailer</SelectItem>
                            <SelectItem value="Distributor">
                              Distributor
                            </SelectItem>
                            <SelectItem value="Hotel/Restaurant">
                              Hotel / Restaurant
                            </SelectItem>
                            <SelectItem value="Other">Other Query</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={2}
                          placeholder="Your local address"
                          {...field}
                          className="resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={3}
                          placeholder="How can we help you?"
                          {...field}
                          className="resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="h-11 w-full text-base font-semibold transition-all"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Enquiry"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
