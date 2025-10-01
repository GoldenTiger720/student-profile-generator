"use client";

import { useTranslations } from 'next-intl';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Code,
  Languages,
  Edit,
  Calendar,
  Building
} from 'lucide-react';
import { mockUser, mockEducation, mockExperience, mockSkills, mockLanguages } from '@/lib/data/mockData';

export default function ProfilePage() {
  const t = useTranslations();

  const getSkillColor = (level: string) => {
    switch (level) {
      case 'expert': return 'bg-purple-500';
      case 'advanced': return 'bg-blue-500';
      case 'intermediate': return 'bg-green-500';
      case 'beginner': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getProficiencyColor = (proficiency: string) => {
    switch (proficiency) {
      case 'native': return 'bg-purple-500';
      case 'fluent': return 'bg-blue-500';
      case 'intermediate': return 'bg-green-500';
      case 'basic': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const calculateProfileCompleteness = () => {
    let score = 0;
    if (mockUser.firstName && mockUser.lastName) score += 15;
    if (mockUser.email) score += 10;
    if (mockUser.phone) score += 10;
    if (mockUser.location) score += 10;
    if (mockUser.bio) score += 15;
    if (mockEducation.length > 0) score += 15;
    if (mockExperience.length > 0) score += 15;
    if (mockSkills.length > 0) score += 10;
    return score;
  };

  const completeness = calculateProfileCompleteness();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          {/* Header Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                    {mockUser.firstName[0]}{mockUser.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <div>
                      <h1 className="text-3xl font-bold">
                        {mockUser.firstName} {mockUser.lastName}
                      </h1>
                      <p className="text-muted-foreground">{mockUser.bio}</p>
                    </div>
                    <Button size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      {t('common.edit')}
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {mockUser.email}
                    </div>
                    {mockUser.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {mockUser.phone}
                      </div>
                    )}
                    {mockUser.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {mockUser.location}
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{t('profile.profileCompleteness')}</span>
                      <span className="text-sm font-medium">{completeness}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${completeness}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <CardTitle>{t('profile.education')}</CardTitle>
                </div>
                <Button variant="outline" size="sm">
                  {t('profile.addEducation')}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockEducation.map((edu) => (
                <div key={edu.id} className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold">{edu.degree}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        {edu.institution}
                      </p>
                      <p className="text-sm">{edu.fieldOfStudy}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {edu.startDate} - {edu.current ? t('profile.current') : edu.endDate}
                      </p>
                    </div>
                    {edu.current && (
                      <Badge variant="secondary">{t('profile.current')}</Badge>
                    )}
                  </div>
                  {edu.description && (
                    <p className="text-sm text-muted-foreground">{edu.description}</p>
                  )}
                  <Separator className="mt-4" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-primary" />
                  <CardTitle>{t('profile.experience')}</CardTitle>
                </div>
                <Button variant="outline" size="sm">
                  {t('profile.addExperience')}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockExperience.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold">{exp.position}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        {exp.company}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {exp.startDate} - {exp.current ? t('profile.current') : exp.endDate}
                      </p>
                    </div>
                    {exp.current && (
                      <Badge variant="secondary">{t('profile.current')}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{exp.description}</p>
                  {exp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {exp.skills.map((skill, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                  <Separator className="mt-4" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Skills & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Skills */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-primary" />
                    <CardTitle>{t('profile.skills')}</CardTitle>
                  </div>
                  <Button variant="outline" size="sm">
                    {t('profile.addSkill')}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {mockSkills.map((skill) => (
                    <Badge key={skill.id} variant="secondary" className="text-sm">
                      <span className={`h-2 w-2 rounded-full mr-2 ${getSkillColor(skill.level)}`}></span>
                      {skill.name}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Languages className="h-5 w-5 text-primary" />
                    <CardTitle>{t('profile.languages')}</CardTitle>
                  </div>
                  <Button variant="outline" size="sm">
                    {t('profile.addLanguage')}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockLanguages.map((lang) => (
                    <div key={lang.id} className="flex items-center justify-between">
                      <span className="font-medium">{lang.language}</span>
                      <Badge variant="outline">
                        <span className={`h-2 w-2 rounded-full mr-2 ${getProficiencyColor(lang.proficiency)}`}></span>
                        {t(`profile.${lang.proficiency}`)}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
