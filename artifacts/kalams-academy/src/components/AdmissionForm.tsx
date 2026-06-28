import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check, ChevronRight, ChevronLeft, User, BookOpen,
  GraduationCap, Clock, Phone, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';

const steps = [
  { id: 1, title: 'Personal Info', icon: User, desc: 'Tell us about the student' },
  { id: 2, title: 'Course', icon: BookOpen, desc: 'Choose your exam track' },
  { id: 3, title: 'Education', icon: GraduationCap, desc: 'Qualification details' },
  { id: 4, title: 'Batch', icon: Clock, desc: 'Pick a schedule' },
  { id: 5, title: 'Contact', icon: Phone, desc: 'How to reach you' },
  { id: 6, title: 'Confirm', icon: CheckCircle2, desc: 'Review & submit' },
];

const courses = [
  { id: 'tnpsc-g1', label: 'TNPSC Group 1', tag: 'Most Popular', color: 'primary' },
  { id: 'tnpsc-g2', label: 'TNPSC Group 2 & 2A', tag: '', color: 'primary' },
  { id: 'tnpsc-g4', label: 'TNPSC Group 4 & VAO', tag: '', color: 'primary' },
  { id: 'ssc', label: 'SSC CGL / CHSL / MTS', tag: '', color: 'secondary' },
  { id: 'bank', label: 'Bank Exams (IBPS/SBI)', tag: '', color: 'secondary' },
  { id: 'railway', label: 'Railway (RRB/NTPC)', tag: '', color: 'secondary' },
];

const batches = [
  { id: 'morning', label: 'Morning', time: '7:00 AM – 10:00 AM', emoji: '🌅' },
  { id: 'afternoon', label: 'Afternoon', time: '2:00 PM – 5:00 PM', emoji: '☀️' },
  { id: 'evening', label: 'Evening', time: '6:00 PM – 9:00 PM', emoji: '🌙' },
  { id: 'weekend', label: 'Weekend', time: 'Sat & Sun Full Day', emoji: '📅' },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export function AdmissionForm() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const totalSteps = 6;

  const handleNext = () => {
    setDirection(1);
    setStep(s => Math.min(s + 1, totalSteps));
  };
  const handlePrev = () => {
    setDirection(-1);
    setStep(s => Math.max(s - 1, 1));
  };

  const progressPct = ((step - 1) / (totalSteps - 1)) * 100;

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="admissions">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-primary/4 to-transparent" />
        <div className="absolute -top-32 right-0 w-[600px] h-[600px] rounded-full bg-secondary/6 blur-[120px]" />
        <div className="absolute -bottom-32 left-0 w-[400px] h-[400px] rounded-full bg-primary/6 blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="max-w-2xl mx-auto text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 border border-primary/20">
            <GraduationCap className="w-4 h-4" />
            Begin Your Journey
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-foreground mb-4 tracking-tight">
            Join Kalam's Academy
          </h2>
          <p className="text-lg text-muted-foreground">
            Secure your seat in Tamil Nadu's finest coaching academy. Takes less than 2 minutes.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Step icons row */}
          <div className="relative flex items-center justify-between mb-10 px-4">
            {/* Track line */}
            <div className="absolute left-6 right-6 top-5 h-0.5 bg-border rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              />
            </div>

            {steps.map((s) => {
              const Icon = s.icon;
              const done = step > s.id;
              const active = step === s.id;
              return (
                <div key={s.id} className="relative flex flex-col items-center z-10">
                  <motion.div
                    animate={{
                      scale: active ? 1.15 : 1,
                      backgroundColor: done ? 'hsl(var(--primary))' : active ? 'hsl(var(--primary))' : 'hsl(var(--muted))',
                    }}
                    transition={{ duration: 0.3 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                      active ? 'border-primary shadow-lg shadow-primary/30' : done ? 'border-primary' : 'border-muted-foreground/20'
                    }`}
                  >
                    {done ? (
                      <Check className="w-4 h-4 text-white" />
                    ) : (
                      <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-muted-foreground'}`} />
                    )}
                  </motion.div>
                  <span className={`hidden sm:block text-[10px] font-semibold mt-1.5 tracking-wide transition-colors ${
                    active ? 'text-primary' : done ? 'text-foreground/70' : 'text-muted-foreground'
                  }`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Form card */}
          <motion.div
            className="bg-card/80 backdrop-blur-md border border-border rounded-3xl shadow-2xl shadow-black/5 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Step header */}
            <div className="px-8 pt-8 pb-6 border-b border-border/50 bg-gradient-to-r from-primary/4 to-transparent">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`header-${step}`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
                    Step {step} of {totalSteps}
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{steps[step - 1].title}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{steps[step - 1].desc}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step content */}
            <div className="px-8 py-8 min-h-[320px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`step-${step}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Step 1: Personal Info */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-sm font-semibold">Full Name <span className="text-primary">*</span></Label>
                        <Input id="fullName" placeholder="e.g. Karthikeyan Selvaraj" className="h-12 rounded-xl text-base" data-testid="input-fullname" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="dob" className="text-sm font-semibold">Date of Birth</Label>
                          <Input id="dob" type="date" className="h-12 rounded-xl" data-testid="input-dob" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold">Gender</Label>
                          <Select>
                            <SelectTrigger className="h-12 rounded-xl" data-testid="select-gender">
                              <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="district" className="text-sm font-semibold">District</Label>
                        <Input id="district" placeholder="e.g. Coimbatore" className="h-12 rounded-xl text-base" data-testid="input-district" />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Course Selection */}
                  {step === 2 && (
                    <div className="space-y-3">
                      <RadioGroup defaultValue="tnpsc-g1" className="space-y-2">
                        {courses.map((course) => (
                          <div key={course.id} className="relative">
                            <RadioGroupItem value={course.id} id={course.id} className="peer sr-only" />
                            <Label
                              htmlFor={course.id}
                              className="flex items-center justify-between border-2 border-muted bg-muted/30 p-4 rounded-xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/40 hover:bg-muted/60"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full border-2 border-current peer-data-[state=checked]:bg-primary flex-shrink-0" />
                                <span className="font-semibold">{course.label}</span>
                              </div>
                              {course.tag && (
                                <span className="text-xs bg-primary text-white px-2 py-0.5 rounded-full font-semibold">
                                  {course.tag}
                                </span>
                              )}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  )}

                  {/* Step 3: Education */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold">Highest Qualification <span className="text-primary">*</span></Label>
                        <Select>
                          <SelectTrigger className="h-12 rounded-xl" data-testid="select-qualification">
                            <SelectValue placeholder="Select Degree" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ug">Undergraduate (B.A / B.Sc / B.E / B.Tech)</SelectItem>
                            <SelectItem value="pg">Postgraduate (M.A / M.Sc / M.E)</SelectItem>
                            <SelectItem value="diploma">Diploma</SelectItem>
                            <SelectItem value="12th">12th Standard</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="college" className="text-sm font-semibold">College / University</Label>
                        <Input id="college" placeholder="e.g. Anna University, Chennai" className="h-12 rounded-xl text-base" data-testid="input-college" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="year" className="text-sm font-semibold">Year of Passing</Label>
                        <Input id="year" placeholder="e.g. 2023" className="h-12 rounded-xl text-base" data-testid="input-year" />
                      </div>
                    </div>
                  )}

                  {/* Step 4: Batch */}
                  {step === 4 && (
                    <RadioGroup defaultValue="morning" className="grid grid-cols-2 gap-3">
                      {batches.map((batch) => (
                        <div key={batch.id}>
                          <RadioGroupItem value={batch.id} id={batch.id} className="peer sr-only" />
                          <Label
                            htmlFor={batch.id}
                            className="flex flex-col items-center justify-center border-2 border-muted bg-muted/30 p-6 rounded-2xl cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/40 text-center gap-1"
                          >
                            <span className="text-2xl mb-1">{batch.emoji}</span>
                            <span className="font-bold text-foreground">{batch.label}</span>
                            <span className="text-xs text-muted-foreground">{batch.time}</span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}

                  {/* Step 5: Contact */}
                  {step === 5 && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-semibold">Mobile Number <span className="text-primary">*</span></Label>
                        <Input id="phone" placeholder="+91 98765 43210" className="h-12 rounded-xl text-base" data-testid="input-phone" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold">Email Address</Label>
                        <Input id="email" type="email" placeholder="student@example.com" className="h-12 rounded-xl text-base" data-testid="input-email" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="whatsapp" className="text-sm font-semibold">WhatsApp Number</Label>
                        <Input id="whatsapp" placeholder="Same as mobile?" className="h-12 rounded-xl text-base" data-testid="input-whatsapp" />
                      </div>
                      <p className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-xl">
                        Our counselor will contact you within 24 hours to confirm your admission details and answer any questions.
                      </p>
                    </div>
                  )}

                  {/* Step 6: Success */}
                  {step === 6 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="text-center py-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                        className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle2 className="w-12 h-12" />
                      </motion.div>
                      <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-3xl font-extrabold text-foreground mb-3"
                      >
                        Application Submitted!
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-muted-foreground max-w-sm mx-auto mb-8 leading-relaxed"
                      >
                        Thank you for choosing Kalam's Academy. Our counselor will contact you within 24 hours to confirm your seat and guide the next steps.
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-3 justify-center"
                      >
                        <Button
                          onClick={() => setStep(1)}
                          variant="outline"
                          className="rounded-full px-8"
                          data-testid="button-new-application"
                        >
                          Submit Another Application
                        </Button>
                        <Button className="rounded-full px-8" data-testid="button-whatsapp-success">
                          Chat on WhatsApp
                        </Button>
                      </motion.div>
                    </motion.div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation footer */}
            {step < 6 && (
              <div className="px-8 pb-8 flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`rounded-full px-6 ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
                  data-testid="button-form-prev"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button
                  onClick={handleNext}
                  className="rounded-full px-8 shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all"
                  data-testid="button-form-next"
                >
                  {step === 5 ? 'Submit Application' : 'Continue'}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
