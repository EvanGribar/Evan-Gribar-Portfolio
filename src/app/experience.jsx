'use client'

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion'
import { ChevronDown } from 'lucide-react'

const experience = [
  {
    company: 'The University of Alabama',
    title: 'Teaching Assistant',
    detailTitle: 'Undergraduate Teaching Assistant (MIS 200)',
    years: '2026 – Present',
    dates: 'Aug 2026 – Present',
    description: 'Guide 100+ undergraduate students in management information systems, business processes, data analysis, and applied business technology. Collaborate with faculty and teaching staff to evaluate course materials, validate assignments and exams, and identify opportunities to improve the student learning experience. Translate technical and analytical concepts into practical business applications.',
  },
  {
    company: 'Mystical Dream Travel',
    title: 'Tech Strategy & Ops Intern',
    detailTitle: 'Technology Strategy & Operations Intern',
    years: '2026 – Present',
    dates: 'May 2026 – Present',
    description: 'Evaluate business requirements, technology platforms, and digital improvement opportunities to enhance customer experience and operational efficiency. Contribute to technology strategy and implementation initiatives, including a website platform migration that improved usability and scalability while reducing annual provider costs by approximately 40%. Translate business needs into practical technology solutions that support long-term business objectives.',
  },
  {
    company: 'Target',
    title: 'Tech Consultant / On-Demand Team Member',
    years: '2024 – 2026',
    dates: 'May 2024 – Apr 2026',
    description: 'Identify customer needs, evaluate consumer technology solutions, and provide recommendations based on product capabilities, budget constraints, and individual use cases. Communicate complex technical concepts and product trade-offs to customers with varying levels of technical experience. Collaborate across departments to support inventory management, fulfillment, customer experience, and operational efficiency in a high-volume retail environment.',
  },
]

export default function Experience() {
  return (
    <Accordion className="experience" aria-label="Professional experience" multiple hiddenUntilFound>
      {experience.map(({ company, title, detailTitle, years, dates, description }) => (
        <AccordionItem key={company} value={company}>
          <AccordionHeader className="role-heading">
            <AccordionTrigger className="role-trigger">
              <span className="entry-copy">
                <span className="role-name">{company}</span><span className="entry-separator">, </span>
                <span className="entry-note">{title}</span>
              </span>{' '}
              <span className="entry-date role-date">
                {years}
                <ChevronDown className="role-chevron" size={12} aria-hidden="true" />
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="role-panel">
            <div className="role-detail">
              <p className="entry-date">{dates}</p>
              {detailTitle && <p>{detailTitle}</p>}
              <p>{description}</p>
            </div>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
