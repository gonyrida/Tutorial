import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Footer } from "@/components/Footer";
import { ChevronDown, ChevronUp, Mail, MessageSquare, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How do I search for resources?",
    answer: "Use the search bar in the navbar or hero section to find resources by title, description, or category. You can also use the filter buttons to narrow down by resource type (books, videos, docs, etc.)."
  },
  {
    question: "Can I upload my own resources?",
    answer: "Yes! After signing up and logging in, you can upload your own resources using the 'Upload Resource' option in your user menu. This helps the community discover new learning materials."
  },
  {
    question: "How does the AI chatbot work?",
    answer: "Our AI chatbot is powered by Google's Gemini AI and can help you with programming questions, recommend resources, and provide guidance on various development topics. Just click the chatbot button and start chatting!"
  },
  {
    question: "Is Tutorial Assistance free to use?",
    answer: "Yes, Tutorial Assistance is completely free to use. You can browse resources, use the AI chatbot, and upload your own content without any cost."
  },
  {
    question: "How do I report inappropriate content?",
    answer: "If you find any inappropriate or incorrect content, please contact us through the contact form or email us at support@tutorialassistance.com. We'll review and take appropriate action."
  },
  {
    question: "Can I suggest new features?",
    answer: "Absolutely! We welcome feature suggestions. Please use the contact form to share your ideas, and we'll consider them for future updates."
  }
];

export const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center">
              <HelpCircle className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about Tutorial Assistance
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="transition-all duration-200 hover:shadow-md">
              <CardHeader 
                className="cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{faq.question}</CardTitle>
                  <Button variant="ghost" size="icon">
                    {openIndex === index ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardHeader>
              {openIndex === index && (
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {faq.answer}
                  </CardDescription>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Still have questions?
              </CardTitle>
              <CardDescription>
                Can't find what you're looking for? We're here to help!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <a href="/contact">Contact Us</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};
