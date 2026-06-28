import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function AdmissionForm() {
  const [step, setStep] = useState(1);
  const totalSteps = 6;

  const handleNext = () => setStep(s => Math.min(s + 1, totalSteps));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="admissions">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-top-left z-0" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Begin Your Journey</h2>
          <p className="text-lg text-muted-foreground">Join Tamil Nadu's finest academy. Fill out the application to secure your seat.</p>
        </div>

        <div className="max-w-2xl mx-auto bg-card rounded-3xl shadow-xl border border-border p-6 md:p-10">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-8 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: '0%' }}
                animate={{ width: `${((step - 1) / (totalSteps - 1)) * 100}%` }}
              />
            </div>
            
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div 
                key={i} 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step > i ? 'bg-primary text-primary-foreground' : 
                  step === i ? 'bg-primary text-primary-foreground ring-4 ring-primary/20' : 
                  'bg-muted text-muted-foreground'
                }`}
              >
                {step > i ? <Check className="w-4 h-4" /> : i}
              </div>
            ))}
          </div>

          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold mb-6">Student Information</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name (as per certificates)</Label>
                      <Input id="fullName" placeholder="e.g. Karthikeyan S" className="h-12" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth</Label>
                        <Input id="dob" type="date" className="h-12" />
                      </div>
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select>
                          <SelectTrigger className="h-12">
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
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold mb-6">Course Selection</h3>
                  <RadioGroup defaultValue="tnpsc-g1" className="space-y-3">
                    {[
                      { id: 'tnpsc-g1', label: 'TNPSC Group 1 (Prelims + Mains)' },
                      { id: 'tnpsc-g2', label: 'TNPSC Group 2 & 2A' },
                      { id: 'tnpsc-g4', label: 'TNPSC Group 4 & VAO' },
                      { id: 'ssc', label: 'SSC CGL / CHSL / MTS' },
                      { id: 'bank', label: 'Bank Exams (IBPS/SBI)' },
                    ].map((course) => (
                      <div key={course.id} className="flex items-center space-x-3 border p-4 rounded-xl hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value={course.id} id={course.id} />
                        <Label htmlFor={course.id} className="flex-1 cursor-pointer font-medium">{course.label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold mb-6">Educational Qualification</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Highest Qualification</Label>
                      <Select>
                        <SelectTrigger className="h-12">
                          <SelectValue placeholder="Select Degree" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ug">Undergraduate (B.A/B.Sc/B.E/B.Tech)</SelectItem>
                          <SelectItem value="pg">Postgraduate (M.A/M.Sc/M.E)</SelectItem>
                          <SelectItem value="diploma">Diploma</SelectItem>
                          <SelectItem value="12th">12th Standard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="college">College / University Name</Label>
                      <Input id="college" placeholder="Anna University, Chennai" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="year">Year of Passing</Label>
                      <Input id="year" placeholder="e.g. 2023" className="h-12" />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold mb-6">Preferred Batch</h3>
                  <RadioGroup defaultValue="morning" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'morning', label: 'Morning Batch', time: '7:00 AM - 10:00 AM' },
                      { id: 'afternoon', label: 'Afternoon Batch', time: '2:00 PM - 5:00 PM' },
                      { id: 'evening', label: 'Evening Batch', time: '6:00 PM - 9:00 PM' },
                      { id: 'weekend', label: 'Weekend Batch', time: 'Sat & Sun Full Day' },
                    ].map((batch) => (
                      <div key={batch.id}>
                        <RadioGroupItem value={batch.id} id={batch.id} className="peer sr-only" />
                        <Label 
                          htmlFor={batch.id} 
                          className="flex flex-col items-center justify-center border-2 border-muted bg-transparent p-6 rounded-xl cursor-pointer hover:bg-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 transition-all text-center"
                        >
                          <span className="font-bold mb-1">{batch.label}</span>
                          <span className="text-sm text-muted-foreground">{batch.time}</span>
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h3 className="text-2xl font-bold mb-6">Contact Details</h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Mobile Number</Label>
                      <Input id="phone" placeholder="+91" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="student@example.com" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City / District</Label>
                      <Input id="city" placeholder="e.g. Madurai" className="h-12" />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Application Submitted!</h3>
                  <p className="text-muted-foreground mb-8">
                    Thank you for choosing Kalam's Academy. Our counselor will contact you within 24 hours to confirm your admission details.
                  </p>
                  <Button variant="outline" onClick={() => setStep(1)} className="rounded-full px-8">
                    Submit Another Application
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {step < 6 && (
            <div className="mt-8 pt-6 border-t flex items-center justify-between">
              <Button 
                variant="ghost" 
                onClick={handlePrev} 
                disabled={step === 1}
                className={step === 1 ? 'opacity-0 pointer-events-none' : ''}
              >
                <ChevronLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Button onClick={handleNext} className="rounded-full px-8">
                {step === 5 ? 'Submit Application' : 'Next Step'} <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
