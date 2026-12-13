// Single source of truth for the resume. Edit this file to update the site.

export interface Link {
  label: string;
  href: string;
}

export interface Role {
  title: string;
  /** Optional dates when a role is one stint within a longer tenure. */
  dates?: string;
  note?: string;
  highlights: string[];
}

export interface Job {
  company: string;
  location?: string;
  dates: string;
  roles: Role[];
}

export interface Resume {
  name: string;
  headline: string;
  location: string;
  links: Link[];
  summary: string;
  skills: { category: string; items: string[] }[];
  experience: Job[];
  education: { degree: string; school: string; year: string; details?: string }[];
  certifications: string[];
}

export const resume: Resume = {
  name: 'Michael Colby',
  headline: 'Software Engineer, Observability & Developer Tooling',
  location: 'San Diego, CA',
  links: [{ label: 'GitHub', href: 'https://github.com/macolby42' }],
  summary:
    'Software engineer with 8+ years building observability, developer tooling, and data pipelines. ' +
    'At Splunk (Cisco) since 2022: ran observability for the Splunk Cloud Platform on Kubernetes with ' +
    'Grafana and Splunk Observability, and now build Go and Python diagnostics and automated runbooks ' +
    'for customer instances. Earlier work spans AWS serverless pipelines, Kafka-to-Go streaming, ' +
    'full-stack React/Spring apps, and machine-learning research at Oak Ridge National Laboratory.',
  skills: [
    { category: 'Languages', items: ['Go', 'Python', 'Java', 'JavaScript/TypeScript', 'C#/.NET'] },
    {
      category: 'Observability',
      items: [
        'Splunk Observability',
        'Grafana Labs stack',
        'Splunk',
        'Elastic Stack',
        'Metrics and telemetry pipelines',
      ],
    },
    {
      category: 'Cloud & infra',
      items: ['Kubernetes', 'AWS (Lambda, API Gateway, Batch)', 'Docker', 'Docker Swarm'],
    },
    {
      category: 'Data & web',
      items: ['Kafka (Confluent)', 'PostgreSQL', 'React', 'Redux', 'Spring Boot', 'REST services'],
    },
    { category: 'Automation', items: ['Developer diagnostics tooling', 'Automated runbooks'] },
  ],
  experience: [
    {
      company: 'Splunk (a Cisco company)',
      dates: 'Apr 2022 – Present',
      roles: [
        {
          title: 'Software Engineer, Developer Tooling',
          dates: 'Oct 2025 – Present',
          highlights: [
            'Build diagnostics tools in Go and Python that give developers fast insight into problems on customer Splunk Cloud instances.',
            'Write automated runbooks that detect and resolve common issues on customer instances without manual intervention.',
          ],
        },
        {
          title: 'Software Engineer, Observability Operations',
          dates: 'Apr 2022 – Sep 2025',
          highlights: [
            'Supported observability for the Splunk Cloud Platform: monitoring, metrics, and alerting across its Kubernetes infrastructure.',
            'Operated and extended the monitoring stack built on Grafana Labs products and Splunk Observability.',
          ],
        },
      ],
    },
    {
      company: 'Mitek Systems',
      location: 'San Diego, CA',
      dates: 'Mar 2020 – 2022',
      roles: [
        {
          title: 'Software Engineer',
          note: 'Promoted from Associate Software Engineer, Jan 2021.',
          highlights: [
            'Launched a serverless document data-pipeline service on AWS Lambda, API Gateway, and AWS Batch for the Document Tooling team.',
            "Built internal tools, from Java desktop apps to AWS web services, that improved the speed and accuracy of other teams' document-labeling work.",
            "Maintained and extended the team's Java desktop application based on internal-user feedback.",
          ],
        },
      ],
    },
    {
      company: 'SAIC',
      location: 'Cookeville, TN',
      dates: '2017 – 2020',
      roles: [
        {
          title: 'Software Engineer Associate',
          note: 'Started as Technical Intern I (2017–2018).',
          highlights: [
            'Tech lead for the Cyber Situational Understanding project (FY2020); directed 5 interns and set the technical plan.',
            'Migrated a big-data analytics platform from Splunk to the open-source Elastic Stack, including custom React visualizations embedded in Kibana.',
            'Built a streaming data pipeline on Confluent Kafka in Python, then rewrote it in Go, learning the language on the job.',
            'Developed full-stack features for a Cloud One workflow app (React, Redux, Spring Boot, PostgreSQL) that matched teams to app-modernization projects.',
            'Built Splunk dashboards and custom visualizations (JavaScript, XML) for cyber situational awareness; built a .NET internal web app as an intern.',
          ],
        },
      ],
    },
    {
      company: 'Oak Ridge National Laboratory',
      location: 'Oak Ridge, TN',
      dates: 'Summer 2017',
      roles: [
        {
          title: 'Research Intern',
          highlights: [
            'Applied machine-learning classifiers in Python to detect radar chaff in data from the national WSR-88D weather-radar network.',
          ],
        },
      ],
    },
  ],
  education: [
    {
      degree: 'B.S. Computer Science, cum laude',
      school: 'Tennessee Technological University',
      year: '2018',
      details: 'Concentration in Software and Scientific Applications; minor in German.',
    },
  ],
  certifications: [
    'AWS Certified Solutions Architect – Associate',
    'AWS Certified Developer – Associate',
  ],
};
