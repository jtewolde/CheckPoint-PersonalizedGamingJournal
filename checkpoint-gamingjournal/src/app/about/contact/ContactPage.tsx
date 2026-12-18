"use client";

import { useState, type FormEvent } from "react";

import {
  Textarea,
  TextInput,
  Button,
  Title,
  Text,
  Select,
  Paper,
  Stack,
  Group,
  Divider,
  ThemeIcon,
} from "@mantine/core";

import { Mail, SendHorizonal, MessageCircle } from "lucide-react";

import toast from "react-hot-toast";

import classes from "./contact.module.css";

const subjectOptions = [
  { value: "general", label: "General Inquiry" },
  { value: "support", label: "Technical Support" },
  { value: "feedback", label: "Feedback or Suggestions" },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !subject || !message.trim()) {
      toast.error("Please complete all required fields.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: name.trim(),
          email: email.trim(),
          subject: subjectOptions.find((option) => option.value === subject)
            ?.label,
          message: message.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your message.");
      }

      toast.success("Your message has been sent successfully!");

      // Reset form after successful submission
      setName("");
      setEmail("");
      setSubject(null);
      setMessage("");
    } catch (error) {
      console.error("Error submitting contact form:", error);

      toast.error("Unable to send your message. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={classes.main}>
      {/* Page Header */}
      <Stack gap={6} className={classes.header}>
        <Title order={1} className={classes.title}>
          Contact Us
        </Title>

        <Text className={classes.description}>
          Have a question, feedback, or need assistance? We'd love to hear from
          you. Send us a message using the form below and we'll get back to you
          as soon as possible.
        </Text>
      </Stack>

      <Divider className={classes.divider} />

      {/* Contact Form */}
      <div className={classes.content}>
        <Paper className={classes.contactCard} radius="md" p="lg">
          <Stack gap="lg">
            {/* Form Header */}
            <Group gap="sm" align="center">
              <ThemeIcon size={44} radius="md" variant="light" color="violet">
                <Mail size={23} />
              </ThemeIcon>

              <Stack gap={2}>
                <Title order={2} className={classes.cardTitle}>
                  Send us a message
                </Title>

                <Text className={classes.cardDescription}>
                  We appreciate your feedback and inquiries.
                </Text>
              </Stack>
            </Group>

            <Divider className={classes.divider} />

            {/* Form */}
            <form onSubmit={handleSubmit} className={classes.form}>
              <TextInput
                label="Name"
                placeholder="Enter your name"
                description="Optional"
                value={name}
                onChange={(e) => setName(e.currentTarget.value)}
                autoComplete="name"
                maxLength={100}
                radius="md"
                size="md"
                className={classes.input}
              />

              <Select
                label="Subject"
                placeholder="Select a subject"
                data={subjectOptions}
                value={subject}
                onChange={setSubject}
                required
                allowDeselect={false}
                radius="md"
                size="md"
                className={classes.input}
                comboboxProps={{
                  withinPortal: true,
                }}
              />

              <TextInput
                label="Email Address"
                placeholder="Enter your email address"
                type="email"
                leftSection={<Mail size={17} />}
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                autoComplete="email"
                maxLength={254}
                required
                radius="md"
                size="md"
                className={classes.input}
              />

              <Textarea
                label="Message"
                placeholder="Tell us how we can help..."
                description="Please provide as much detail as possible."
                value={message}
                onChange={(e) => setMessage(e.currentTarget.value)}
                minRows={5}
                maxRows={10}
                maxLength={5000}
                autosize
                required
                radius="md"
                size="md"
                className={classes.input}
              />

              <Group justify="flex-end" mt="xs">
                <Button
                  type="submit"
                  size="md"
                  radius="md"
                  className={classes.sendButton}
                  rightSection={<SendHorizonal size={17} />}
                  loading={loading}
                  disabled={
                    !email.trim() || !message.trim() || !subject || loading
                  }
                >
                  Send Message
                </Button>
              </Group>
            </form>
          </Stack>
        </Paper>
      </div>
    </main>
  );
}
