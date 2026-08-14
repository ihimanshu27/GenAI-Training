---
name: interview-prep
description: 'Generate interview preparation questions tailored by role and experience level. Use when you need exactly 5 technical and 5 behavioral interview questions based on Role and Number of years.'
argument-hint: 'Role: <job title>; Number of years: <experience>'
user-invocable: true
disable-model-invocation: false
---

# Interview Prep

## Outcome
Produce a role-specific interview prep set with exactly:
- 5 technical interview questions
- 5 behavioral interview questions

All questions must be appropriate for the provided Role and Number of years of experience.

## When To Use
- Preparing for upcoming technical interviews
- Practicing role-specific technical depth by seniority
- Practicing behavioral storytelling for the same target role and level

## Inputs
- Required: Role
- Required: Number of years

## Input Format
Use either structured arguments or plain text, but include both fields clearly.

Examples:
- Role: Data Analyst; Number of years: 2
- Role: Python Developer; Number of years: 5
- Role: DevOps Engineer; Number of years: 8

## Procedure
1. Parse and validate inputs.
   - Extract Role and Number of years.
   - If either value is missing, ask a concise follow-up to collect only the missing field.
   - If Number of years is not numeric, ask the user to provide a numeric value.

2. Determine seniority band.
   - 0 to 1 years: Entry level
   - 2 to 4 years: Mid level
   - 5 to 8 years: Senior level
   - 9 or more years: Lead or principal level

3. Build technical question depth by seniority.
   - Entry: core fundamentals, tooling basics, simple debugging and implementation tasks.
   - Mid: practical design choices, trade-offs, testing, performance basics, cross-functional collaboration.
   - Senior: architecture decisions, scale, reliability, mentoring, incident handling, optimization trade-offs.
   - Lead/Principal: system strategy, organization-level design, governance, risk management, and decision leadership.

4. Build behavioral focus by seniority.
   - Entry: teamwork, learning, communication, ownership of small tasks.
   - Mid: conflict handling, prioritization, stakeholder communication, delivery accountability.
   - Senior: leadership under ambiguity, mentoring impact, decision quality, handling failures.
   - Lead/Principal: influence across teams, strategic alignment, change leadership, executive communication.

5. Generate exactly 10 questions.
   - Create exactly 5 technical questions.
   - Create exactly 5 behavioral questions.
   - Ensure questions are not duplicates and are clearly relevant to the Role.

6. Run quality checks before final response.
   - Count check: exactly 10 total questions.
   - Category check: exactly 5 technical and 5 behavioral.
   - Relevance check: every question must map to the Role and experience band.
   - Clarity check: each question is interview-ready and specific.

7. Return in the required format.
   - Include a short heading line with Role and Number of years.
   - Present two sections: Technical Questions and Behavioral Questions.
   - Use numbered lists in each section.

## Decision Logic
- Missing Role: request Role before generating.
- Missing or non-numeric Number of years: request a valid numeric value before generating.
- If Number of years is negative: ask for a non-negative value.
- If Role is generic (for example, Engineer): still proceed, but tailor to the nearest broad software interview profile.

## Completion Criteria
- Inputs are present and valid.
- Output includes exactly 5 technical and 5 behavioral questions.
- Questions match both Role and Number of years.
- Output is clearly formatted and immediately usable for interview practice.

## Output Template
Role: <Role>
Number of years: <Number of years>
Seniority band: <Derived band>

Technical Questions (5)
1. ...
2. ...
3. ...
4. ...
5. ...

Behavioral Questions (5)
1. ...
2. ...
3. ...
4. ...
5. ...
