'use client'
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const PromoSection = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/10 via-secondary to-accent/20"
        >
          <div className="relative z-10 py-16 lg:py-24 px-8 lg:px-16 text-center">
            <span className="inline-block text-sm font-medium tracking-widest text-primary uppercase mb-4">
              Limited Time Offer
            </span>
            <h2 className="font-display text-3xl lg:text-5xl font-semibold mb-4">
              Get 20% Off Your First Order
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Subscribe to our newsletter and receive an exclusive discount code for your first purchase.
            </p>
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 bg-foreground text-background hover:bg-foreground/90"
            >
              <Link href="/signup">
                Join Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/20 rounded-full blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
};
