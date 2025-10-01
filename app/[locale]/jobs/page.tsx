"use client";

import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MapPin, Briefcase, Clock, Euro, Building } from 'lucide-react';
import { mockJobs, mockCompanies } from '@/lib/data/mockData';

export default function JobsPage() {
  const t = useTranslations();
  const params = useParams();
  const locale = params.locale as string;

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [employmentFilter, setEmploymentFilter] = useState('all');

  const getCompany = (companyId: string) => {
    return mockCompanies.find(c => c.id === companyId);
  };

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = searchQuery === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getCompany(job.companyId)?.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType = typeFilter === 'all' || job.type === typeFilter;
    const matchesEmployment = employmentFilter === 'all' || job.employmentType === employmentFilter;

    return matchesSearch && matchesType && matchesEmployment;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const getTypeVariant = (type: string) => {
    return type === 'remote' ? 'default' : 'secondary';
  };

  const getEmploymentVariant = (type: string) => {
    switch (type) {
      case 'full-time': return 'default';
      case 'part-time': return 'secondary';
      case 'internship': return 'outline';
      default: return 'outline';
    }
  };

  const getEmploymentKey = (type: string) => {
    switch (type) {
      case 'full-time': return 'fullTime';
      case 'part-time': return 'partTime';
      case 'internship': return 'internship';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold">{t('jobs.title')}</h1>
            <p className="text-muted-foreground text-lg">{t('jobs.subtitle')}</p>
          </div>

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={t('jobs.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Filter Dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t('jobs.filterByType')}</label>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="remote">{t('jobs.remote')}</SelectItem>
                        <SelectItem value="hybrid">{t('jobs.hybrid')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t('jobs.filterByType')}</label>
                    <Select value={employmentFilter} onValueChange={setEmploymentFilter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Employment</SelectItem>
                        <SelectItem value="full-time">{t('jobs.fullTime')}</SelectItem>
                        <SelectItem value="part-time">{t('jobs.partTime')}</SelectItem>
                        <SelectItem value="internship">{t('jobs.internship')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t('jobs.filterByExperience')}</label>
                    <Select defaultValue="all">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="entry-level">{t('jobs.entryLevel')}</SelectItem>
                        <SelectItem value="junior">{t('jobs.junior')}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            {filteredJobs.length} {t('jobs.jobsFound')}
          </div>

          {/* Jobs List */}
          {filteredJobs.length > 0 ? (
            <div className="space-y-4">
              {filteredJobs.map((job) => {
                const company = getCompany(job.companyId);
                return (
                  <Card key={job.id} className="hover:border-primary transition-colors">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <CardTitle className="text-xl">{job.title}</CardTitle>
                            <Badge variant={getTypeVariant(job.type)}>
                              {t(`jobs.${job.type}`)}
                            </Badge>
                            <Badge variant={getEmploymentVariant(job.employmentType)}>
                              {t(`jobs.${getEmploymentKey(job.employmentType)}`)}
                            </Badge>
                          </div>
                          <CardDescription className="space-y-1">
                            <div className="flex items-center gap-1">
                              <Building className="h-3 w-3" />
                              {company?.name}
                            </div>
                            <div className="flex flex-wrap gap-3 text-xs">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Briefcase className="h-3 w-3" />
                                {job.experienceLevel}
                              </span>
                              {job.salary && (
                                <span className="flex items-center gap-1">
                                  <Euro className="h-3 w-3" />
                                  {job.salary.min} - {job.salary.max} {job.salary.currency}/month
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {formatDate(job.postedDate)}
                              </span>
                            </div>
                          </CardDescription>
                        </div>
                        <Link href={`/${locale}/jobs/${job.id}`}>
                          <Button>{t('jobs.applyNow')}</Button>
                        </Link>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {job.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {job.requiredSkills.slice(0, 5).map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {job.requiredSkills.length > 5 && (
                          <Badge variant="outline" className="text-xs">
                            +{job.requiredSkills.length - 5} more
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">{t('jobs.noJobsFound')}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
