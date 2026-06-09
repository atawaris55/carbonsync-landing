import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, LineChart, FileCheck, ArrowRight, FileText, X, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: <Upload size={20} />,
    title: 'Upload Your Data',
    desc: 'Upload invoices, fuel records, and energy bills — or connect systems directly via API.',
    detail: 'Supports PDF, CSV, Excel, API integrations with SAP, Oracle, and 50+ ERP systems.',
  },
  {
    step: '02',
    icon: <LineChart size={20} />,
    title: 'Calculate Emissions',
    desc: 'Our AI converts your data into certified Scope 1, 2 & 3 emissions using approved factors.',
    detail: 'GHG Protocol aligned with IPCC AR6 emission factors, updated quarterly.',
  },
  {
    step: '03',
    icon: <FileCheck size={20} />,
    title: 'Get Reports & Act',
    desc: 'Receive audit-ready reports and actionable AI recommendations to reduce carbon risk.',
    detail: 'One-click BRSR, CSRD, GRI, and SEC-compliant disclosure generation.',
  },
];

const formatFileSize = (bytes) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = useCallback((files) => {
    const validFiles = Array.from(files).filter(
      (f) => f.type === 'application/pdf' || f.name.endsWith('.pdf') ||
             f.type === 'text/csv' || f.name.endsWith('.csv') ||
             f.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || f.name.endsWith('.xlsx')
    );
    if (validFiles.length > 0) {
      setUploadedFiles((prev) => [
        ...prev,
        ...validFiles.map((f) => ({
          name: f.name,
          size: f.size,
          type: f.name.split('.').pop().toUpperCase(),
          id: Date.now() + Math.random(),
        })),
      ]);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const removeFile = useCallback((id) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  return (
    <section id="how-it-works" className="section-spacing bg-white px-6 md:px-8 relative">
      <div className="container-max">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">

          {/* Left Column: Header + Step Navigation */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-label">Simple Process</span>
              <h2 className="section-title">
                How CarbonSync Works
              </h2>
              <p className="text-sm text-text-secondary leading-relaxed mb-10">
                From raw business data to measurable impact in three steps. Hover over each step to explore.
              </p>
            </motion.div>

            {/* Step List — vertical accordion */}
            <div className="flex flex-col relative">
              {/* Vertical connector line */}
              <div className="absolute left-[19px] top-0 bottom-0 w-px bg-slate-200" />

              {/* Active progress line */}
              <motion.div
                className="absolute left-[19px] top-0 w-px bg-primary-green origin-top"
                animate={{
                  height: `${((activeStep + 1) / steps.length) * 100}%`,
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />

              {steps.map((s, i) => {
                const isActive = activeStep === i;
                return (
                  <motion.div
                    key={s.step}
                    className="relative pl-12 pb-8 last:pb-0 cursor-pointer group"
                    onMouseEnter={() => setActiveStep(i)}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                  >
                    {/* Step dot */}
                    <motion.div
                      className={`absolute left-[11px] top-1 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center transition-colors duration-300 ${
                        isActive
                          ? 'bg-primary-green border-primary-green'
                          : 'bg-white border-slate-300 group-hover:border-primary-green/50'
                      }`}
                      animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {isActive && (
                        <motion.div
                          className="w-1.5 h-1.5 rounded-full bg-white"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.2 }}
                        />
                      )}
                    </motion.div>

                    {/* Step number + title row */}
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`text-[10px] font-bold uppercase tracking-wider transition-colors duration-300 ${
                        isActive ? 'text-primary-green' : 'text-text-muted'
                      }`}>
                        Step {s.step}
                      </span>
                    </div>

                    <h3 className={`text-sm font-semibold transition-colors duration-300 mb-1 ${
                      isActive ? 'text-text-primary' : 'text-text-muted'
                    }`}>
                      {s.title}
                    </h3>

                    {/* Expandable description */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="text-xs text-text-secondary leading-relaxed mt-1">
                            {s.desc}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Active Step Detail Card */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                className="w-full max-w-[520px] bg-bg-secondary border border-slate-200 rounded-xl p-8 md:p-10 relative overflow-hidden"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Decorative step number watermark */}
                <span className="absolute top-4 right-6 text-[80px] font-bold text-slate-100 leading-none select-none pointer-events-none">
                  {steps[activeStep].step}
                </span>

                <div className="relative z-10">
                  {/* Icon + badge */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-primary-green/10 text-primary-green flex items-center justify-center">
                      {steps[activeStep].icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-primary-green uppercase tracking-wider">
                        Step {steps[activeStep].step} of 03
                      </span>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {steps[activeStep].title}
                      </h3>
                    </div>
                  </div>

                  {/* Main description */}
                  <p className="text-sm text-text-secondary leading-relaxed mb-6">
                    {steps[activeStep].desc}
                  </p>

                  {/* PDF Upload Zone — Only visible for Step 01 */}
                  {activeStep === 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="mb-6"
                    >
                      {/* Drop zone */}
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all duration-300 ${
                          isDragging
                            ? 'border-primary-green bg-primary-green/5 scale-[1.01]'
                            : 'border-slate-300 bg-white hover:border-primary-green/50 hover:bg-bg-tertiary'
                        }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.csv,.xlsx"
                          multiple
                          className="hidden"
                          onChange={(e) => {
                            handleFiles(e.target.files);
                            e.target.value = '';
                          }}
                        />
                        <div className={`w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center transition-colors duration-300 ${
                          isDragging ? 'bg-primary-green/15 text-primary-green' : 'bg-bg-secondary text-text-muted'
                        }`}>
                          <Upload size={20} />
                        </div>
                        <p className="text-xs font-semibold text-text-primary mb-1">
                          {isDragging ? 'Drop your files here' : 'Drag & drop or click to upload'}
                        </p>
                        <p className="text-[10px] text-text-muted">
                          Supports PDF, CSV, XLSX — max 25MB per file
                        </p>
                      </div>

                      {/* Uploaded files list */}
                      <AnimatePresence>
                        {uploadedFiles.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-3 flex flex-col gap-2"
                          >
                            {uploadedFiles.map((file) => (
                              <motion.div
                                key={file.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-3 py-2.5"
                              >
                                <div className="w-8 h-8 rounded bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0">
                                  <FileText size={14} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-[11px] font-semibold text-text-primary truncate">{file.name}</p>
                                  <p className="text-[9px] text-text-muted">{formatFileSize(file.size)} · {file.type}</p>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <CheckCircle2 size={14} className="text-primary-green" />
                                  <button
                                    onClick={(e) => { e.stopPropagation(); removeFile(file.id); }}
                                    className="w-5 h-5 rounded hover:bg-slate-100 flex items-center justify-center text-text-muted hover:text-red-500 transition-colors"
                                  >
                                    <X size={12} />
                                  </button>
                                </div>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {/* Detail tag */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4 flex items-start gap-3">
                    <div className="w-6 h-6 rounded bg-primary-green/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ArrowRight size={12} className="text-primary-green" />
                    </div>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {steps[activeStep].detail}
                    </p>
                  </div>

                  {/* Step progress indicator */}
                  <div className="flex gap-2 mt-8">
                    {steps.map((_, i) => (
                      <motion.div
                        key={i}
                        className={`h-1 rounded-full transition-colors duration-300 ${
                          i <= activeStep ? 'bg-primary-green' : 'bg-slate-200'
                        }`}
                        animate={{ width: i === activeStep ? 32 : 12 }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
