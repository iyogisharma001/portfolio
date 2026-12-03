"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Send } from "lucide-react";
import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { submitContact } from "@/actions/contact";
import { cn } from "@/lib/utils";
import { contactSchema, type ContactField, type ContactInput } from "@/lib/validations";

const inputClasses =
  "w-full rounded-md border bg-card px-3 py-2 text-ink outline-none transition-colors placeholder:text-faint focus:border-accent";

function fieldBorder(hasError: boolean) {
  return hasError ? "border-red-600 dark:border-red-400" : "border-rule hover:border-faint";
}

type FieldProps = {
  label: string;
  error?: string;
  hint?: ReactNode;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

function Field({ label, error, hint, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
        </label>
        {hint}
      </div>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined })}
      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const textFields: {
  name: Exclude<ContactField, "message">;
  label: string;
  props: InputHTMLAttributes<HTMLInputElement>;
}[] = [
  { name: "name", label: "Name", props: { autoComplete: "name", placeholder: "Your name" } },
  {
    name: "email",
    label: "Email",
    props: { type: "email", autoComplete: "email", placeholder: "you@example.com", inputMode: "email" },
  },
];

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "", website: "" },
  });

  const messageLength = useWatch({ control, name: "message" })?.length ?? 0;

  async function onSubmit(values: ContactInput) {
    try {
      const result = await submitContact(values);
      if (result.ok) {
        toast.success("Message sent", { description: result.message });
        reset();
        return;
      }

      for (const [field, message] of Object.entries(result.fieldErrors ?? {})) {
        setError(field as ContactField, { type: "server", message });
      }
      toast.error("Couldn't send your message", { description: result.message });
    } catch {
      toast.error("Network error", {
        description: "Your message wasn't sent. Check your connection and try again.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {textFields.map(({ name, label, props }) => (
          <Field key={name} label={label} error={errors[name]?.message}>
            {(aria) => (
              <input
                {...aria}
                {...props}
                {...register(name)}
                className={cn(inputClasses, fieldBorder(Boolean(errors[name])))}
              />
            )}
          </Field>
        ))}
      </div>

      <Field label="Subject" error={errors.subject?.message}>
        {(aria) => (
          <input
            {...aria}
            {...register("subject")}
            placeholder="Internship opportunity at …"
            className={cn(inputClasses, fieldBorder(Boolean(errors.subject)))}
          />
        )}
      </Field>

      <Field
        label="Message"
        error={errors.message?.message}
        hint={
          <span
            className={cn(
              "font-mono text-xs tabular-nums",
              messageLength > 2000 ? "text-red-700 dark:text-red-400" : "text-faint",
            )}
          >
            {messageLength}/2000
          </span>
        }
      >
        {(aria) => (
          <textarea
            {...aria}
            {...register("message")}
            rows={6}
            placeholder="Tell me a little about the role or project…"
            className={cn(inputClasses, "resize-y", fieldBorder(Boolean(errors.message)))}
          />
        )}
      </Field>

      {/* Honeypot: invisible to people and assistive tech, irresistible to bots. */}
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <span />
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-w-36 items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send className="size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
