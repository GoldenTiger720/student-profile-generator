"use client";

import { useTranslations } from 'next-intl';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  MapPin,
  Briefcase,
  Clock,
  Euro,
  Building,
  Users,
  Globe,
  CheckCircle2,
  Sparkles,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { mockJobs, mockCompanies, mockSkills, mockLanguages } from '@/lib/data/mockData';

export default function JobDetailPage() {
  const t = useTranslations();
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const jobId = params.id as string;

  const [isApplying, setIsApplying] = useState(false);
  const [motivation, setMotivation] = useState('');
  const [availability, setAvailability] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [matchResult, setMatchResult] = useState<{
    totalScore: number;
    embeddingScore: number;
    skillScore: number;
    feedback: string;
  } | null>(null);

  const job = mockJobs.find(j => j.id === jobId);
  const company = job ? mockCompanies.find(c => c.id === job.companyId) : null;

  if (!job || !company) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <p>Job not found</p>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getEmploymentKey = (type: string) => {
    switch (type) {
      case 'full-time': return 'fullTime';
      case 'part-time': return 'partTime';
      case 'internship': return 'internship';
      default: return type;
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Get user CV from localStorage (or mock data)
      const userDataStr = localStorage.getItem('user');
      const userData = userDataStr ? JSON.parse(userDataStr) : null;

      // Create candidate CV text from profile
      const candidateCV = `
Name: ${userData?.name || 'User'}
Email: ${userData?.email || 'user@example.com'}
Skills: ${mockSkills.map(s => s.name).join(', ')}
Languages: ${mockLanguages.map(l => `${l.language} (${l.proficiency})`).join(', ')}
      `.trim();

      // Call the AI matching API
      const response = await fetch('/api/match-job', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobDescription: `${job.title}\n\n${job.description}\n\nResponsibilities:\n${job.responsibilities.join('\n')}\n\nRequirements:\n${job.requirements.join('\n')}`,
          jobRequiredSkills: job.requiredSkills,
          candidateCV,
          candidateSkills: mockSkills.map(s => s.name),
          motivationLetter: motivation,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze application');
      }

      const result = await response.json();
      setMatchResult(result);
      setIsSubmitting(false);
      setShowSuccess(true);

      // Save application to localStorage
      const applications = JSON.parse(localStorage.getItem('applications') || '[]');
      applications.push({
        id: `app-${Date.now()}`,
        jobId: job.id,
        jobTitle: job.title,
        companyName: company?.name || '',
        appliedDate: new Date().toISOString(),
        status: result.totalScore >= 70 ? 'matched' : result.totalScore >= 50 ? 'reviewing' : 'not-matched',
        matchScore: result.totalScore,
        motivation,
        availability,
        feedback: result.feedback,
      });
      localStorage.setItem('applications', JSON.stringify(applications));

      // Redirect to applications page after 3 seconds
      setTimeout(() => {
        router.push(`/${locale}/applications`);
      }, 3000);
    } catch (error) {
      console.error('Error submitting application:', error);
      setIsSubmitting(false);
      alert('Failed to submit application. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Back Button */}
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>

          {/* Job Header */}
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <CardTitle className="text-2xl sm:text-3xl">{job.title}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building className="h-4 w-4" />
                    <span className="font-medium text-foreground">{company.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant={job.type === 'remote' ? 'default' : 'secondary'}>
                      {t(`jobs.${job.type}`)}
                    </Badge>
                    <Badge variant="outline">{t(`jobs.${getEmploymentKey(job.employmentType)}`)}</Badge>
                    <Badge variant="outline">{job.experienceLevel}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                    {job.salary && (
                      <span className="flex items-center gap-1">
                        <Euro className="h-4 w-4" />
                        {job.salary.min} - {job.salary.max} {job.salary.currency}/month
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Posted {formatDate(job.postedDate)}
                    </span>
                  </div>
                </div>
                <div className="flex sm:flex-col gap-2">
                  <Button size="lg" onClick={() => setIsApplying(true)} className="flex-1 sm:flex-none">
                    {t('jobs.applyNow')}
                  </Button>
                  <Button size="lg" variant="outline" className="flex-1 sm:flex-none">
                    Save
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Job Description */}
          <Card>
            <CardHeader>
              <CardTitle>{t('jobs.jobDetails')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{job.description}</p>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>{t('jobs.requirements')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>{t('jobs.responsibilities')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex gap-2">
                    <Briefcase className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card>
            <CardHeader>
              <CardTitle>{t('jobs.benefits')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {job.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* About Company */}
          <Card>
            <CardHeader>
              <CardTitle>{t('jobs.aboutCompany')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{company.description}</p>
              <Separator />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    {t('jobs.companySize')}
                  </div>
                  <p className="font-medium">{company.size}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building className="h-4 w-4" />
                    {t('jobs.industry')}
                  </div>
                  <p className="font-medium">{company.industry}</p>
                </div>
                {company.website && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe className="h-4 w-4" />
                      Website
                    </div>
                    <a href={company.website} className="font-medium text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                      Visit website
                    </a>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Required Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {job.requiredSkills.map((skill, idx) => (
                  <Badge key={idx} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Application Dialog */}
      <Dialog open={isApplying} onOpenChange={setIsApplying}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t('applications.applicationForm.title')}</DialogTitle>
            <DialogDescription>
              {job.title} at {company.name}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitApplication} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="motivation">{t('applications.applicationForm.motivation')}</Label>
              <Textarea
                id="motivation"
                placeholder={t('applications.applicationForm.motivationPlaceholder')}
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                rows={8}
                required
                minLength={100}
              />
              <p className="text-xs text-muted-foreground">
                {t('applications.applicationForm.motivationDescription')}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability">{t('applications.applicationForm.availability')}</Label>
              <Input
                id="availability"
                placeholder={t('applications.applicationForm.availabilityPlaceholder')}
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
              />
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <Sparkles className="h-5 w-5" />
                <span className="font-medium">{t('applications.applicationForm.aiAnalysis')}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                {t('applications.applicationForm.expectedFeedback')}
              </p>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsApplying(false)} disabled={isSubmitting}>
                {t('common.cancel')}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('applications.applicationForm.submitting')}
                  </>
                ) : (
                  t('applications.applicationForm.submitApplication')
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent>
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <DialogTitle className="text-center">{t('applications.applicationForm.applicationSubmitted')}</DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4">
            {matchResult && (
              <>
                <div className="py-4">
                  <div className="text-5xl font-bold text-primary mb-2">
                    {matchResult.totalScore}%
                  </div>
                  <div className="text-sm text-muted-foreground">{t('applications.matchScore')}</div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <div className="text-2xl font-semibold text-blue-600 dark:text-blue-400">
                      {matchResult.embeddingScore}%
                    </div>
                    <div className="text-xs text-muted-foreground">Profile Similarity</div>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                    <div className="text-2xl font-semibold text-green-600 dark:text-green-400">
                      {matchResult.skillScore}%
                    </div>
                    <div className="text-xs text-muted-foreground">Skills Match</div>
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-lg text-left">
                  <div className="font-medium mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    AI Feedback
                  </div>
                  <p className="text-sm text-muted-foreground">{matchResult.feedback}</p>
                </div>
              </>
            )}
          </div>
          <DialogFooter className="sm:justify-center">
            <Button onClick={() => router.push(`/${locale}/applications`)}>
              {t('nav.applications')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
