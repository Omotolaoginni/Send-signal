# General skills rules
This file define baseline engineering and product standards applied accross this repository

## Code oraganization
Readable and omaintainable code is prioritized.

Large files are avioded. Features are organized into modules such as

Leads
Templates
Campaigns
Analytics
Settings

# Naming conventions

Files are named in kebab-case
Components are named in PascalCase
Functions are named in camelCase
Variables are named in camelCase
Constants are named in UPPER_SNAKE_CASE

## Data validation 
Client imput is treated as untrustworthy. All input is validated and sanitized before use. 

Validation occurs on the server -side before data becomes persistent or before message is sent to the user. 

Phone mumbers are mormalised before storage 
messaging operation inclide idempotency safeguards.

## Compliance enforcement
messaging operations must opt-in and unsubscribe requirements.
Unsubscribe keywords are to be recognized and enforced 
duplicate messages are to be preveenteed

## User interface rules
UI styling follows the design tokens defined in design-tokens.tokens.json

Color usage must reference token defined in design-tokens.css

Typography must reference token defined in design-tokens.css


Spacings, border, radii, shadows, will make use of Tailwind CSS utility classes

color and typography must reference tokens defined in design-tokens.css and not use Tailwind CSS Utility classes
Arbitrary font size are prohibited. all font sizes must be defined in design-tokens.css

## Product Safety rules

Large messages sends must require user confirmation
Campaign execution will have controls for:
- pause
- stop
- resume
- cancel
- see progress review

## Testing expectations

Each feature includes verification of
- successful primary workflow
- invalid input behaviour
- compliance behaviour
- edge case behaviour
