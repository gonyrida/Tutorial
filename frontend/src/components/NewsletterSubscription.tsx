import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Mail, CheckCircle, AlertCircle } from "lucide-react";

interface NewsletterSubscriptionProps {
  className?: string;
  showTitle?: boolean;
  compact?: boolean;
}

export const NewsletterSubscription = ({ 
  className = "", 
  showTitle = true, 
  compact = false 
}: NewsletterSubscriptionProps) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error" | "duplicate">("idle");
  const { toast } = useToast();
  const { user } = useAuth();

  // Pre-fill email if user is logged in
  useState(() => {
    if (user?.email) {
      setEmail(user.email);
      setName(user.user_metadata?.full_name || "");
    }
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    if (!validateEmail(email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      // Check if subscriber already exists
      const { data: existingSubscriber } = await supabase
        .from("newsletter_subscribers")
        .select("id, email")
        .eq("email", email.toLowerCase().trim())
        .single();

      if (existingSubscriber) {
        setStatus("duplicate");
        toast({
          title: "Already subscribed!",
          description: "You are already subscribed to our newsletter.",
          variant: "default",
        });
        return;
      }

      // Insert new subscriber
      const { error } = await supabase
        .from("newsletter_subscribers")
        .insert({
          email: email.toLowerCase().trim(),
          name: name.trim() || null,
          user_id: user?.id || null,
          is_active: true,
        });

      if (error) {
        throw error;
      }

      setStatus("success");
      toast({
        title: "Thanks for subscribing!",
        description: "You'll receive updates about new resources and features.",
      });

      // Reset form
      setEmail("");
      setName("");
    } catch (error: any) {
      console.error("Newsletter subscription error:", error);
      setStatus("error");
      toast({
        title: "Subscription failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "error":
      case "duplicate":
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      default:
        return <Mail className="w-5 h-5 text-primary" />;
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case "success":
        return "Thanks for subscribing!";
      case "duplicate":
        return "You are already subscribed!";
      case "error":
        return "Something went wrong. Please try again.";
      default:
        return null;
    }
  };

  if (compact) {
    return (
      <div className={`space-y-4 ${className}`}>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="flex-1"
            required
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>
        {status !== "idle" && (
          <div className="flex items-center gap-2 text-sm">
            {getStatusIcon()}
            <span className={status === "success" ? "text-green-600" : "text-orange-600"}>
              {getStatusMessage()}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {getStatusIcon()}
          {showTitle && "Newsletter Subscription"}
        </CardTitle>
        <CardDescription>
          Stay updated with the latest resources and features. No spam, unsubscribe anytime.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newsletter-name">Name (Optional)</Label>
            <Input
              id="newsletter-name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newsletter-email">Email Address *</Label>
            <Input
              id="newsletter-email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Subscribing..." : "Subscribe to Newsletter"}
          </Button>
          {status !== "idle" && (
            <div className="flex items-center gap-2 text-sm">
              {getStatusIcon()}
              <span className={status === "success" ? "text-green-600" : "text-orange-600"}>
                {getStatusMessage()}
              </span>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
};
