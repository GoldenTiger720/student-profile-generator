"use client";

import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Building,
  MapPin,
  Calendar,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  ArrowRight,
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  Briefcase
} from 'lucide-react';
import { mockApplications, mockJobs, mockCompanies } from '@/lib/data/mockData';
import { useState } from 'react';

export default function ApplicationsPage() {
  const t = useTranslations();
  const params = useParams();
  const locale = params.locale as string;

  const [selectedApplication, setSelectedApplication] = useState<string | null>(null);

  const getJob = (jobId: string) => mockJobs.find(j => j.id === jobId);
  const getCompany = (companyId: string) => mockCompanies.find(c => c.id === companyId);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'matched': return 'bg-green-500';
      case 'reviewing': return 'bg-blue-500';
      case 'pending': return 'bg-yellow-500';
      case 'not-matched': return 'bg-red-500';
      case 'interview': return 'bg-purple-500';
      case 'rejected': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'matched': return <CheckCircle2 className="h-5 w-5" />;
      case 'reviewing': return <Clock className="h-5 w-5" />;
      case 'pending': return <Clock className="h-5 w-5" />;
      case 'not-matched': return <XCircle className="h-5 w-5" />;
      case 'interview': return <Calendar className="h-5 w-5" />;
      case 'rejected': return <XCircle className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusKey = (status: string) => {
    switch (status) {
      case 'not-matched': return 'notMatched';
      default: return status;
    }
  };

  const selectedApp = selectedApplication
    ? mockApplications.find(a => a.id === selectedApplication)
    : null;
  const selectedJob = selectedApp ? getJob(selectedApp.jobId) : null;
  const selectedCompany = selectedJob ? getCompany(selectedJob.companyId) : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold">{t('applications.title')}</h1>
            <p className="text-muted-foreground text-lg">{t('applications.subtitle')}</p>
          </div>

          {/* Applications List */}
          {mockApplications.length > 0 ? (
            <div className="space-y-4">
              {mockApplications.map((application) => {
                const job = getJob(application.jobId);
                const company = job ? getCompany(job.companyId) : null;
                if (!job || !company) return null;

                return (
                  <Card key={application.id} className="hover:border-primary transition-colors">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row gap-4 justify-between">
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <CardTitle className="text-xl">{job.title}</CardTitle>
                            <Badge variant="outline" className={`${getStatusColor(application.status)} text-white`}>
                              <div className="mr-1">{getStatusIcon(application.status)}</div>
                              {t(`applications.${getStatusKey(application.status)}`)}
                            </Badge>
                          </div>
                          <CardDescription className="space-y-1">
                            <div className="flex items-center gap-1">
                              <Building className="h-3 w-3" />
                              {company.name}
                            </div>
                            <div className="flex flex-wrap gap-3 text-xs">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {t('applications.appliedOn')} {formatDate(application.appliedDate)}
                              </span>
                              {application.matchScore !== undefined && (
                                <span className="flex items-center gap-1 font-medium text-primary">
                                  <Briefcase className="h-3 w-3" />
                                  {t('applications.matchScore')}: {application.matchScore}%
                                </span>
                              )}
                            </div>
                          </CardDescription>
                        </div>
                        <div className="flex sm:flex-col gap-2">
                          {application.feedback && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedApplication(application.id)}
                              className="flex-1 sm:flex-none"
                            >
                              {t('applications.viewDetails')}
                            </Button>
                          )}
                          <Link href={`/${locale}/jobs/${job.id}`}>
                            <Button variant="ghost" size="sm" className="flex-1 sm:flex-none">
                              View Job
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </CardHeader>
                    {application.matchScore !== undefined && (
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{t('applications.matchScore')}</span>
                            <span className="font-medium">{application.matchScore}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                application.matchScore >= 75
                                  ? 'bg-green-500'
                                  : application.matchScore >= 50
                                  ? 'bg-yellow-500'
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${application.matchScore}%` }}
                            ></div>
                          </div>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center space-y-4">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto" />
                <div className="space-y-2">
                  <p className="text-lg font-medium">{t('applications.noApplications')}</p>
                  <p className="text-muted-foreground">Start applying to jobs to see them here</p>
                </div>
                <Link href={`/${locale}/jobs`}>
                  <Button>
                    {t('applications.browseJobs')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Feedback Dialog */}
      <Dialog open={!!selectedApplication} onOpenChange={() => setSelectedApplication(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{t('feedback.aiAssessment')}</DialogTitle>
            {selectedJob && selectedCompany && (
              <DialogDescription>
                {selectedJob.title} at {selectedCompany.name}
              </DialogDescription>
            )}
          </DialogHeader>

          {selectedApp && selectedApp.feedback && (
            <div className="space-y-6">
              {/* Match Score */}
              {selectedApp.matchScore !== undefined && (
                <div className="text-center py-6 bg-muted rounded-lg">
                  <div className="text-5xl font-bold mb-2">
                    <span className={
                      selectedApp.matchScore >= 75
                        ? 'text-green-600'
                        : selectedApp.matchScore >= 50
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }>
                      {selectedApp.matchScore}%
                    </span>
                  </div>
                  <p className="text-muted-foreground">{t('applications.matchScore')}</p>
                </div>
              )}

              <Separator />

              {/* Strengths */}
              {selectedApp.feedback.strengths.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-green-600">
                    <TrendingUp className="h-5 w-5" />
                    <h3 className="font-semibold">{t('feedback.strengths')}</h3>
                  </div>
                  <ul className="space-y-2 ml-7">
                    {selectedApp.feedback.strengths.map((strength, idx) => (
                      <li key={idx} className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Areas for Improvement */}
              {selectedApp.feedback.areasForImprovement.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-orange-600">
                    <TrendingDown className="h-5 w-5" />
                    <h3 className="font-semibold">{t('feedback.areasForImprovement')}</h3>
                  </div>
                  <ul className="space-y-2 ml-7">
                    {selectedApp.feedback.areasForImprovement.map((area, idx) => (
                      <li key={idx} className="flex gap-2">
                        <XCircle className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Recommendations */}
              {selectedApp.feedback.recommendations.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-blue-600">
                    <Lightbulb className="h-5 w-5" />
                    <h3 className="font-semibold">{t('feedback.recommendations')}</h3>
                  </div>
                  <ul className="space-y-2 ml-7">
                    {selectedApp.feedback.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex gap-2">
                        <ArrowRight className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Separator />

              {/* Next Steps */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <ArrowRight className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">{t('feedback.nextSteps')}</h3>
                </div>
                <p className="text-sm text-muted-foreground ml-7">
                  {selectedApp.feedback.nextSteps}
                </p>
              </div>

              {/* Thank You */}
              <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg text-center">
                <p className="text-sm font-medium">{t('feedback.thankYou')}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
