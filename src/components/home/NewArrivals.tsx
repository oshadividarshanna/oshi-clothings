'use client'
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProductGrid } from '@/components/product';
import { products } from '@/lib/data';
import { Button } from '@/components/ui/button';

export const NewArrivals = () => {
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);
  // If not enough new products, show all
  const displayProducts = newProducts.length >= 4 ? newProducts : products.slice(0, 4);

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12"
        >
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-semibold mb-2">
              New Arrivals
            </h2>
            <p className="text-muted-foreground">
              Fresh styles just landed in our store
            </p>
          </div>
          <Button asChild variant="ghost" className="group">
            <Link href="/shop?filter=new">
              Shop New
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>

        <ProductGrid products={displayProducts} />
      </div>
    </section>
  );
};
