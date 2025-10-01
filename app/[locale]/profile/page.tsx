"use client";

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
  Building,
  Plus,
  Trash2
} from 'lucide-react';
import { mockUser, mockEducation, mockExperience, mockSkills, mockLanguages } from '@/lib/data/mockData';
import type { Education, Experience, Skill, Language } from '@/lib/data/types';

export default function ProfilePage() {
  const t = useTranslations();

  // State for data
  const [education, setEducation] = useState<Education[]>(mockEducation);
  const [experience, setExperience] = useState<Experience[]>(mockExperience);
  const [skills, setSkills] = useState<Skill[]>(mockSkills);
  const [languages, setLanguages] = useState<Language[]>(mockLanguages);

  // State for modals
  const [showEducationModal, setShowEducationModal] = useState(false);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  // State for editing
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [editingLanguage, setEditingLanguage] = useState<Language | null>(null);

  // Form states for Education
  const [eduForm, setEduForm] = useState({
    institution: '',
    degree: '',
    fieldOfStudy: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });

  // Form states for Experience
  const [expForm, setExpForm] = useState({
    company: '',
    position: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    skills: [] as string[]
  });

  // Form states for Skill
  const [skillForm, setSkillForm] = useState({
    name: '',
    level: 'beginner' as 'beginner' | 'intermediate' | 'advanced' | 'expert'
  });

  // Form states for Language
  const [langForm, setLangForm] = useState({
    language: '',
    proficiency: 'basic' as 'basic' | 'intermediate' | 'fluent' | 'native'
  });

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

  // Handler functions for Education
  const handleAddEducation = () => {
    setEditingEducation(null);
    setEduForm({
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    });
    setShowEducationModal(true);
  };

  const handleEditEducation = (edu: Education) => {
    setEditingEducation(edu);
    setEduForm({
      institution: edu.institution,
      degree: edu.degree,
      fieldOfStudy: edu.fieldOfStudy,
      startDate: edu.startDate,
      endDate: edu.endDate || '',
      current: edu.current,
      description: edu.description || ''
    });
    setShowEducationModal(true);
  };

  const handleSaveEducation = () => {
    if (editingEducation) {
      // Edit existing
      setEducation(education.map(e =>
        e.id === editingEducation.id
          ? { ...editingEducation, ...eduForm, endDate: eduForm.current ? undefined : eduForm.endDate }
          : e
      ));
    } else {
      // Add new
      const newEdu: Education = {
        id: `edu-${Date.now()}`,
        userId: mockUser.id,
        ...eduForm,
        endDate: eduForm.current ? undefined : eduForm.endDate
      };
      setEducation([...education, newEdu]);
    }
    setShowEducationModal(false);
  };

  const handleDeleteEducation = (id: string) => {
    setEducation(education.filter(e => e.id !== id));
  };

  // Handler functions for Experience
  const handleAddExperience = () => {
    setEditingExperience(null);
    setExpForm({
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      skills: []
    });
    setShowExperienceModal(true);
  };

  const handleEditExperience = (exp: Experience) => {
    setEditingExperience(exp);
    setExpForm({
      company: exp.company,
      position: exp.position,
      startDate: exp.startDate,
      endDate: exp.endDate || '',
      current: exp.current,
      description: exp.description,
      skills: exp.skills
    });
    setShowExperienceModal(true);
  };

  const handleSaveExperience = () => {
    if (editingExperience) {
      // Edit existing
      setExperience(experience.map(e =>
        e.id === editingExperience.id
          ? { ...editingExperience, ...expForm, endDate: expForm.current ? undefined : expForm.endDate }
          : e
      ));
    } else {
      // Add new
      const newExp: Experience = {
        id: `exp-${Date.now()}`,
        userId: mockUser.id,
        ...expForm,
        endDate: expForm.current ? undefined : expForm.endDate
      };
      setExperience([...experience, newExp]);
    }
    setShowExperienceModal(false);
  };

  const handleDeleteExperience = (id: string) => {
    setExperience(experience.filter(e => e.id !== id));
  };

  // Handler functions for Skills
  const handleAddSkill = () => {
    setEditingSkill(null);
    setSkillForm({ name: '', level: 'beginner' });
    setShowSkillModal(true);
  };

  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill);
    setSkillForm({ name: skill.name, level: skill.level });
    setShowSkillModal(true);
  };

  const handleSaveSkill = () => {
    if (editingSkill) {
      // Edit existing
      setSkills(skills.map(s =>
        s.id === editingSkill.id
          ? { ...editingSkill, ...skillForm }
          : s
      ));
    } else {
      // Add new
      const newSkill: Skill = {
        id: `skill-${Date.now()}`,
        userId: mockUser.id,
        ...skillForm
      };
      setSkills([...skills, newSkill]);
    }
    setShowSkillModal(false);
  };

  const handleDeleteSkill = (id: string) => {
    setSkills(skills.filter(s => s.id !== id));
  };

  // Handler functions for Languages
  const handleAddLanguage = () => {
    setEditingLanguage(null);
    setLangForm({ language: '', proficiency: 'basic' });
    setShowLanguageModal(true);
  };

  const handleEditLanguage = (lang: Language) => {
    setEditingLanguage(lang);
    setLangForm({ language: lang.language, proficiency: lang.proficiency });
    setShowLanguageModal(true);
  };

  const handleSaveLanguage = () => {
    if (editingLanguage) {
      // Edit existing
      setLanguages(languages.map(l =>
        l.id === editingLanguage.id
          ? { ...editingLanguage, ...langForm }
          : l
      ));
    } else {
      // Add new
      const newLang: Language = {
        id: `lang-${Date.now()}`,
        userId: mockUser.id,
        ...langForm
      };
      setLanguages([...languages, newLang]);
    }
    setShowLanguageModal(false);
  };

  const handleDeleteLanguage = (id: string) => {
    setLanguages(languages.filter(l => l.id !== id));
  };

  const calculateProfileCompleteness = () => {
    let score = 0;
    if (mockUser.firstName && mockUser.lastName) score += 15;
    if (mockUser.email) score += 10;
    if (mockUser.phone) score += 10;
    if (mockUser.location) score += 10;
    if (mockUser.bio) score += 15;
    if (education.length > 0) score += 15;
    if (experience.length > 0) score += 15;
    if (skills.length > 0) score += 10;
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
                <Button variant="outline" size="sm" onClick={handleAddEducation}>
                  <Plus className="h-4 w-4 mr-1" />
                  {t('profile.addEducation')}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {education.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No education added yet. Click "Add Education" to get started.
                </p>
              ) : (
                education.map((edu) => (
                  <div key={edu.id} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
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
                      <div className="flex gap-2">
                        {edu.current && (
                          <Badge variant="secondary">{t('profile.current')}</Badge>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => handleEditEducation(edu)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteEducation(edu.id)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </div>
                    {edu.description && (
                      <p className="text-sm text-muted-foreground">{edu.description}</p>
                    )}
                    <Separator className="mt-4" />
                  </div>
                ))
              )}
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
                <Button variant="outline" size="sm" onClick={handleAddExperience}>
                  <Plus className="h-4 w-4 mr-1" />
                  {t('profile.addExperience')}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {experience.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  No experience added yet. Click "Add Experience" to get started.
                </p>
              ) : (
                experience.map((exp) => (
                  <div key={exp.id} className="space-y-2">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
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
                      <div className="flex gap-2">
                        {exp.current && (
                          <Badge variant="secondary">{t('profile.current')}</Badge>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => handleEditExperience(exp)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteExperience(exp.id)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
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
                ))
              )}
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
                  <Button variant="outline" size="sm" onClick={handleAddSkill}>
                    <Plus className="h-4 w-4 mr-1" />
                    {t('profile.addSkill')}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {skills.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No skills added yet.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge
                        key={skill.id}
                        variant="secondary"
                        className="text-sm cursor-pointer hover:bg-secondary/80"
                        onClick={() => handleEditSkill(skill)}
                      >
                        <span className={`h-2 w-2 rounded-full mr-2 ${getSkillColor(skill.level)}`}></span>
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                )}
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
                  <Button variant="outline" size="sm" onClick={handleAddLanguage}>
                    <Plus className="h-4 w-4 mr-1" />
                    {t('profile.addLanguage')}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {languages.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No languages added yet.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {languages.map((lang) => (
                      <div
                        key={lang.id}
                        className="flex items-center justify-between cursor-pointer hover:bg-muted/50 p-2 rounded"
                        onClick={() => handleEditLanguage(lang)}
                      >
                        <span className="font-medium">{lang.language}</span>
                        <Badge variant="outline">
                          <span className={`h-2 w-2 rounded-full mr-2 ${getProficiencyColor(lang.proficiency)}`}></span>
                          {t(`profile.${lang.proficiency}`)}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Education Modal */}
      <Dialog open={showEducationModal} onOpenChange={setShowEducationModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingEducation ? 'Edit Education' : 'Add Education'}
            </DialogTitle>
            <DialogDescription>
              {editingEducation ? 'Update your education information' : 'Add new education to your profile'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="institution">Institution *</Label>
                <Input
                  id="institution"
                  value={eduForm.institution}
                  onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
                  placeholder="e.g. Harvard University"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="degree">Degree *</Label>
                <Input
                  id="degree"
                  value={eduForm.degree}
                  onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
                  placeholder="e.g. Bachelor's"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="fieldOfStudy">Field of Study *</Label>
              <Input
                id="fieldOfStudy"
                value={eduForm.fieldOfStudy}
                onChange={(e) => setEduForm({ ...eduForm, fieldOfStudy: e.target.value })}
                placeholder="e.g. Computer Science"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date *</Label>
                <Input
                  id="startDate"
                  type="month"
                  value={eduForm.startDate}
                  onChange={(e) => setEduForm({ ...eduForm, startDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endDate">End Date {!eduForm.current && '*'}</Label>
                <Input
                  id="endDate"
                  type="month"
                  value={eduForm.endDate}
                  onChange={(e) => setEduForm({ ...eduForm, endDate: e.target.value })}
                  disabled={eduForm.current}
                  required={!eduForm.current}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="current"
                checked={eduForm.current}
                onCheckedChange={(checked: boolean) => setEduForm({ ...eduForm, current: checked })}
              />
              <Label htmlFor="current" className="cursor-pointer">
                I am currently studying here
              </Label>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={eduForm.description}
                onChange={(e) => setEduForm({ ...eduForm, description: e.target.value })}
                placeholder="Describe your studies, achievements, etc."
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEducationModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEducation}>
              {editingEducation ? 'Save Changes' : 'Add Education'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Experience Modal */}
      <Dialog open={showExperienceModal} onOpenChange={setShowExperienceModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingExperience ? 'Edit Experience' : 'Add Experience'}
            </DialogTitle>
            <DialogDescription>
              {editingExperience ? 'Update your work experience' : 'Add new work experience to your profile'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="company">Company *</Label>
                <Input
                  id="company"
                  value={expForm.company}
                  onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                  placeholder="e.g. Google"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Position *</Label>
                <Input
                  id="position"
                  value={expForm.position}
                  onChange={(e) => setExpForm({ ...expForm, position: e.target.value })}
                  placeholder="e.g. Software Engineer"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expStartDate">Start Date *</Label>
                <Input
                  id="expStartDate"
                  type="month"
                  value={expForm.startDate}
                  onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expEndDate">End Date {!expForm.current && '*'}</Label>
                <Input
                  id="expEndDate"
                  type="month"
                  value={expForm.endDate}
                  onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
                  disabled={expForm.current}
                  required={!expForm.current}
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="expCurrent"
                checked={expForm.current}
                onCheckedChange={(checked: boolean) => setExpForm({ ...expForm, current: checked })}
              />
              <Label htmlFor="expCurrent" className="cursor-pointer">
                I currently work here
              </Label>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expDescription">Description *</Label>
              <Textarea
                id="expDescription"
                value={expForm.description}
                onChange={(e) => setExpForm({ ...expForm, description: e.target.value })}
                placeholder="Describe your responsibilities and achievements"
                rows={4}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expSkills">Skills (comma-separated)</Label>
              <Input
                id="expSkills"
                value={expForm.skills.join(', ')}
                onChange={(e) => setExpForm({ ...expForm, skills: e.target.value.split(',').map(s => s.trim()).filter(s => s) })}
                placeholder="e.g. React, TypeScript, Node.js"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowExperienceModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveExperience}>
              {editingExperience ? 'Save Changes' : 'Add Experience'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Skill Modal */}
      <Dialog open={showSkillModal} onOpenChange={setShowSkillModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingSkill ? 'Edit Skill' : 'Add Skill'}
            </DialogTitle>
            <DialogDescription>
              {editingSkill ? 'Update your skill information' : 'Add a new skill to your profile'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="skillName">Skill Name *</Label>
              <Input
                id="skillName"
                value={skillForm.name}
                onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                placeholder="e.g. React"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="skillLevel">Proficiency Level *</Label>
              <Select
                value={skillForm.level}
                onValueChange={(value) => setSkillForm({ ...skillForm, level: value as typeof skillForm.level })}
              >
                <SelectTrigger id="skillLevel">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            {editingSkill && (
              <Button variant="destructive" onClick={() => { handleDeleteSkill(editingSkill.id); setShowSkillModal(false); }}>
                Delete
              </Button>
            )}
            <Button variant="outline" onClick={() => setShowSkillModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveSkill}>
              {editingSkill ? 'Save Changes' : 'Add Skill'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Language Modal */}
      <Dialog open={showLanguageModal} onOpenChange={setShowLanguageModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingLanguage ? 'Edit Language' : 'Add Language'}
            </DialogTitle>
            <DialogDescription>
              {editingLanguage ? 'Update your language proficiency' : 'Add a new language to your profile'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="languageName">Language *</Label>
              <Input
                id="languageName"
                value={langForm.language}
                onChange={(e) => setLangForm({ ...langForm, language: e.target.value })}
                placeholder="e.g. English"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proficiency">Proficiency Level *</Label>
              <Select
                value={langForm.proficiency}
                onValueChange={(value) => setLangForm({ ...langForm, proficiency: value as typeof langForm.proficiency })}
              >
                <SelectTrigger id="proficiency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="basic">Basic</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="fluent">Fluent</SelectItem>
                  <SelectItem value="native">Native</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            {editingLanguage && (
              <Button variant="destructive" onClick={() => { handleDeleteLanguage(editingLanguage.id); setShowLanguageModal(false); }}>
                Delete
              </Button>
            )}
            <Button variant="outline" onClick={() => setShowLanguageModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveLanguage}>
              {editingLanguage ? 'Save Changes' : 'Add Language'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
