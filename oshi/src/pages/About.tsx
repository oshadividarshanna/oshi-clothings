import { motion } from 'framer-motion';
import { Layout } from '@/components/layout';

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h1 className="font-display text-4xl lg:text-5xl font-semibold mb-6">
            Our Story
          </h1>
          <p className="text-lg text-muted-foreground mb-12">
            Founded with a passion for timeless elegance and modern design
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl mx-auto"
        >
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-6">
              At Oshi's Clothing, we believe that fashion is more than just clothing—it's a form of self-expression, 
              a way to tell your story without saying a word. Founded in 2024, our brand was born from a desire to 
              create pieces that transcend trends and stand the test of time.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our collections are thoughtfully designed for the modern woman who values both style and substance. 
              We source the finest materials and work with skilled artisans to create garments that look beautiful, 
              feel comfortable, and last for years to come.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Sustainability is at the heart of everything we do. We're committed to ethical manufacturing practices, 
              using eco-friendly materials whenever possible, and minimizing our environmental footprint. When you 
              choose Oshi's, you're not just choosing quality—you're choosing to make a positive impact.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Thank you for being part of our journey. We can't wait to help you discover pieces that make you 
              feel confident, elegant, and unmistakably you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="font-display text-4xl font-semibold text-primary mb-2">
                100+
              </div>
              <p className="text-muted-foreground">Unique Designs</p>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-semibold text-primary mb-2">
                50K+
              </div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl font-semibold text-primary mb-2">
                15+
              </div>
              <p className="text-muted-foreground">Countries Shipped</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default About;
