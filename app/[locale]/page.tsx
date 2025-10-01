import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Navbar } from '@/components/navbar';
import { TestimonialCarousel } from '@/components/testimonial-carousel';
import {
  Sparkles,
  Clock,
  Shield,
  FileCheck,
  Upload,
  Search,
  MessageSquare,
  ArrowRight,
  MapPin
} from 'lucide-react';

export default function Home({ params: { locale } }: { params: { locale: string } }) {
  const t = useTranslations();

  const features = [
    {
      icon: Sparkles,
      title: t('home.features.aiPowered.title'),
      description: t('home.features.aiPowered.description'),
    },
    {
      icon: Clock,
      title: t('home.features.fastFeedback.title'),
      description: t('home.features.fastFeedback.description'),
    },
    {
      icon: Shield,
      title: t('home.features.transparent.title'),
      description: t('home.features.transparent.description'),
    },
    {
      icon: FileCheck,
      title: t('home.features.easyApplication.title'),
      description: t('home.features.easyApplication.description'),
    },
  ];

  const steps = [
    {
      icon: Upload,
      title: t('home.howItWorks.step1.title'),
      description: t('home.howItWorks.step1.description'),
    },
    {
      icon: Search,
      title: t('home.howItWorks.step2.title'),
      description: t('home.howItWorks.step2.description'),
    },
    {
      icon: MessageSquare,
      title: t('home.howItWorks.step3.title'),
      description: t('home.howItWorks.step3.description'),
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-background py-12 sm:py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                The <span className="text-orange-500">#1 Job Site</span> to Find Remote Jobs. No Ads, Scams, or Junk
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                Find legitimate work-from-home jobs with options for flexible hours and hybrid work.
              </p>
              <Link href={`/${locale}/jobs`}>
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg rounded-lg">
                  Find Your Next Remote Job!
                </Button>
              </Link>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative w-full aspect-square max-w-xl mx-auto">
                <Image
                  src="/assets/banner.png"
                  alt="Remote work professional"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Carousel Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">
            Awesome Companies Hiring for Remote Jobs*
          </h2>
          <div className="relative">
            {/* Gradient overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 dark:from-gray-900 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 dark:from-gray-900 to-transparent z-10"></div>

            {/* Scrolling container */}
            <div className="flex gap-16 animate-scroll">
              {/* First set */}
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <div key={`first-${num}`} className="flex-shrink-0 w-32 h-20 relative opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                  <Image
                    src={`/assets/company/logo${num}.png`}
                    alt={`Company ${num}`}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <div key={`second-${num}`} className="flex-shrink-0 w-32 h-20 relative opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                  <Image
                    src={`/assets/company/logo${num}.png`}
                    alt={`Company ${num}`}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Auto-Apply Banner */}
      <section className="bg-teal-700 dark:bg-teal-800 py-4">
        <div className="container mx-auto px-4">
          <p className="text-center text-white font-medium flex items-center justify-center gap-2">
            <span className="text-yellow-400">⚡</span>
            Now apply to more jobs faster with auto-apply!
          </p>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 bg-white dark:bg-background relative overflow-hidden">
        {/* Decorative Plus Signs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-32 left-32 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-16 left-56 text-4xl text-orange-300 dark:text-orange-700">+</div>
          <div className="absolute top-40 left-72 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-20 left-96 text-4xl text-yellow-300 dark:text-yellow-700">+</div>

          <div className="absolute top-52 left-24 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-64 left-16 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-56 left-48 text-4xl text-teal-300 dark:text-teal-700">+</div>
          <div className="absolute top-72 left-64 text-4xl text-gray-200 dark:text-gray-800">+</div>

          <div className="absolute top-20 right-10 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-40 right-32 text-4xl text-gray-200 dark:text-gray-800">+</div>
          <div className="absolute top-60 right-20 text-4xl text-gray-200 dark:text-gray-800">+</div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            Featuring <span className="underline decoration-orange-500 decoration-4 underline-offset-4">100k+</span> Flexible & Remote Jobs
          </h2>

          {/* Job Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-8">
            {/* Job Card 1 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <Badge variant="destructive" className="bg-orange-500">New!</Badge>
                </div>
                <CardTitle className="text-xl mb-4">Infrastructure PMO Lead</CardTitle>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline">Hybrid Remote Work</Badge>
                  <Badge variant="outline">Full-Time</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Charlotte, NC, Dallas, TX
                </p>
              </CardContent>
            </Card>

            {/* Job Card 2 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <Badge variant="destructive" className="bg-orange-500">New!</Badge>
                </div>
                <CardTitle className="text-xl mb-4">Service Desk Agent</CardTitle>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline">100% Remote Work</Badge>
                  <Badge variant="outline">Alternative Schedule</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  US National
                </p>
              </CardContent>
            </Card>

            {/* Job Card 3 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <Badge variant="destructive" className="bg-orange-500">New!</Badge>
                </div>
                <CardTitle className="text-xl mb-4">Senior Director Entity and Core Software Engineering</CardTitle>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline">Hybrid Remote Work</Badge>
                  <Badge variant="outline">Full-Time</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Morris Plains, NJ
                </p>
              </CardContent>
            </Card>

            {/* Job Card 4 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <Badge variant="destructive" className="bg-orange-500">New!</Badge>
                </div>
                <CardTitle className="text-xl mb-4">Account Executive</CardTitle>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline">Hybrid Remote Work</Badge>
                  <Badge variant="outline">Full-Time</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  New York, NY
                </p>
              </CardContent>
            </Card>

            {/* Job Card 5 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <Badge variant="destructive" className="bg-orange-500">New!</Badge>
                </div>
                <CardTitle className="text-xl mb-4">Senior Staff Network Engineer</CardTitle>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline">100% Remote Work</Badge>
                  <Badge variant="outline">Alternative Schedule</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Amsterdam, NH, Netherlands
                </p>
              </CardContent>
            </Card>

            {/* Job Card 6 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm text-muted-foreground">Today</span>
                  <Badge variant="destructive" className="bg-orange-500">New!</Badge>
                </div>
                <CardTitle className="text-xl mb-4">Senior Security Researcher</CardTitle>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="outline">Hybrid Remote Work</Badge>
                  <Badge variant="outline">Alternative Schedule</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  Bangalore, KA, India
                </p>
              </CardContent>
            </Card>
          </div>

          {/* View All Jobs Button */}
          <div className="text-center">
            <Link href={`/${locale}/jobs`}>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                View All Jobs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
            What Our Members Are Saying
          </h2>

          {/* Rating Display */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="bg-teal-600 text-white px-6 py-4 rounded-lg">
              <div className="text-4xl font-bold">4.6</div>
              <div className="text-sm">out of 5</div>
            </div>
            <div>
              <div className="text-2xl font-semibold mb-1">14,000+ Reviews</div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4].map((star) => (
                    <span key={star} className="text-yellow-400 text-xl">★</span>
                  ))}
                  <span className="text-yellow-400 text-xl">☆</span>
                </div>
                <span className="text-teal-600 font-medium">sitejabber</span>
              </div>
            </div>
          </div>

          {/* Testimonial Card */}
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white dark:bg-gray-800 shadow-xl border-0 mb-12">
              <CardContent className="p-8 sm:p-12">
                <blockquote className="text-center">
                  <p className="text-xl sm:text-2xl leading-relaxed mb-6">
                    "<span className="text-orange-500 font-semibold">RemoteStart made it easy to apply</span> for a great job at a reputable company that meets my criteria! Highly satisfied."
                  </p>
                  <footer className="text-lg text-muted-foreground">
                    - Sedric G., <span className="font-semibold text-foreground">Hired at Yelp</span>
                  </footer>
                </blockquote>
              </CardContent>
            </Card>

            {/* Avatar Carousel */}
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      {/* How FlexJobs is Different Section */}
      <section className="py-20 bg-white dark:bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            How RemoteStart is <span className="relative inline-block">
              Different
              <span className="absolute bottom-0 left-0 w-full h-1 bg-orange-500"></span>
            </span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Feature 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Higher Quality Remote Job Listings</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Only legit remote jobs. No ads, scams, or junk to sift through. Our team spends 200+ hours/day verifying every job.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Unlimited Job Search Resources</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Full access to all features including unlimited remote jobs, articles, skills tests, and webinars to help you with your remote job search.
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center mt-1">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Save Time with Auto-Apply</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Apply to more jobs in less time with ExpertApply! Land your remote job fast by using our AI to quickly auto-fill your job applications.
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Link href={`/${locale}/signup`}>
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-6 text-lg w-full sm:w-auto">
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Decorative background shapes */}
                <div className="absolute top-10 right-10 w-64 h-64 bg-teal-500 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute bottom-10 left-10 w-48 h-48 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>

                {/* Person image placeholder - using the design image itself as reference */}
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  <Image
                    src="/assets/3.png"
                    alt="Professional using tablet"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            {t('home.features.title')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-2 hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            {t('home.howItWorks.title')}
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    <div className="flex flex-col items-center text-center">
                      <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4">
                        {index + 1}
                      </div>
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent -translate-x-1/2"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            {t('home.hero.title')}
          </h2>
          <p className="text-lg sm:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            {t('common.tagline')}
          </p>
          <Link href={`/${locale}/signup`}>
            <Button size="lg" variant="secondary">
              {t('home.hero.cta')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 {t('common.appName')}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
