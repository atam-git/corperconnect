# Product Requirements Document (PRD)
## NYSC Social & Community Platform

**Document status:** Consolidated product definition — draft for design and engineering  
**Version:** 2.0 (hiring and business accounts added)  
**Date:** 16 November 2026, revised 30 November 2026  
**Initial market:** Nigeria  
**Product type:** Mobile-first social networking and community platform

---

## Document conventions

This PRD consolidates decisions and recommendations from product discovery. It distinguishes:

- **Agreed baseline:** A product decision explicitly established in the discussion.
- **Recommended:** A proposed default that should guide the MVP unless discovery or implementation reveals a strong reason to change it.
- **To validate:** A dependency or unresolved detail that must be confirmed before implementation.

The PRD is intended to be the product source of truth for subsequent screen-by-screen specifications, technical architecture and delivery planning. It does not assume access to NYSC systems, APIs or official data unless that access is independently confirmed.

### Revision note, version 2.0 (30 November 2026)

After the first approved prototype, the product owner and the business sponsor agreed a compromise that adds hiring. What changed:

- There are now **two kinds of account: corper and business**. Only approved businesses post jobs. Corpers no longer post jobs.
- Corpers **apply in the app** with one tap, using a hiring profile (degree, school, skills).
- Businesses can also **search corpers who turned on "Open to work"** and invite them to apply.
- **Chat exists only between a corper and a business.** The business starts it, after an application. There is still no other direct messaging and no group chat.
- The main navigation becomes Home, Community, **Jobs**, Explore, Profile for corpers. Create becomes a floating button on Home.
- Weight: social and hiring are equal pillars. Social still carries launch growth, because a talent pool needs users first.

The full hiring rules are in sections 11a and 11b. Sections that were overruled by this revision are marked "(revised in 2.0)". The first approved version of this PRD is in git history (tag `demo-locked-2026-11-22` on the prototype).

# 1. Executive Summary

## 1.1 Product overview

The product is a social and community platform built specifically around the Nigerian National Youth Service Corps (NYSC) experience.

It gives prospective, current and former corps members a digital home to connect, share experiences, discover useful information, participate in communities, find accommodation, buy and sell items, organise events, and preserve relationships formed during their service year.

The platform follows a member through the full NYSC journey:

1. Before orientation camp.
2. During orientation camp.
3. During posting and service at a Place of Primary Assignment (PPA).
4. During Community Development Service (CDS).
5. During redeployment, where applicable.
6. At completion of national service.
7. After passing out, as an alumnus.

The product has two equal pillars (revised in 2.0):

1. **A social network for corpers:** photos and videos from camp, stories, discussions, questions, polls and communities.
2. **Jobs and hiring, with a practical marketplace:** approved businesses post jobs, corpers apply, and businesses can find corpers who are open to work. Alongside it sit items for sale, accommodation and roommates, and events.

Corpers post whatever they need or want to share: a camp video, a roommate request, an item for sale, a new community. **Jobs are posted by businesses, not by corpers.** Neither pillar is secondary. Onboarding, navigation and Explore must show both from the first screen.

The product must feel native to the NYSC experience. It should not be a generic social network with an NYSC label, nor a generic classifieds site.

## 1.2 Product vision

To become the digital home of the NYSC experience in Nigeria, connecting corps members across batches, camps and states while preserving the relationships, communities and memories they build during service.

## 1.3 Core value proposition

The product combines two equal pillars, joined by NYSC communities:

- **Social connection:** Share camp photos and videos, experiences, discussions and questions. Follow people and build relationships.
- **Jobs and marketplace:** Find jobs and gigs from approved businesses and apply in the app. Businesses find corpers who are open to work. Find accommodation and roommates, items for sale and events across Nigeria.
- **NYSC communities:** Connect with people from the same batch, camp, state, CDS activities and shared interests. Communities carry both social posts and opportunities.

These experiences should reinforce one another rather than operate as unrelated products.

## 1.4 Product principles

1. **NYSC-first:** Product structure, terminology and journeys should reflect the actual NYSC lifecycle.
2. **Two equal pillars:** Social participation and hiring (jobs, plus marketplace, accommodation and events) carry equal weight in navigation, onboarding and Explore. Neither is a side feature. Social drives early growth, because a talent pool needs members first.
3. **Nationwide discovery:** Explore must expose users to relevant content and opportunities across Nigeria, not only their current state or batch.
4. **Low-friction onboarding:** Users should be able to create an account before they have every NYSC detail.
5. **Trust with clear limits:** Verification confirms membership, not the truthfulness of every post or the legitimacy of every transaction.
6. **Member-led communities:** Corps members can run communities, with platform oversight and clear separation from NYSC authority.
7. **Messaging only where it serves hiring:** Chat exists between a corper and a business, started by the business after an application. Everything else stays centred on posts, comments and community participation (revised in 2.0).
8. **Continuity after service:** Passing out changes a member's status, not their right to retain their account and relationships.
9. **MVP before sophistication:** Start with understandable rules and operational tools; improve using actual usage and moderation data.

# 2. Goals, Non-goals and Success Measures

## 2.1 Primary goals

- Give corps members a place to share their NYSC experiences.
- Make it easy to find and connect with people from the same batch, camp and state.
- Encourage meaningful interaction through posts, discussions, comments, reactions and communities.
- Help members discover useful information and people across Nigeria.
- Connect corps members with real jobs and gigs: approved businesses post, corpers apply, and businesses can find corpers by degree, school, skills and place.
- Support practical needs: accommodation and roommates, and buying or selling items.
- Make it easy to organise meetups, reunions and other events.
- Preserve friendships, communities and memories beyond the service year.
- Establish a trustworthy environment through membership verification, reporting and moderation.

## 2.2 Non-goals for the initial release

The initial product is not intended to provide:

- Heavy recruiting tools: interview scheduling, CV file storage, team accounts for businesses, bulk messaging, candidate scoring or exports. Applications carry a short profile and a note, with four simple statuses (see 11a).
- Direct messaging between corpers, or group chat. Chat exists only between a corper and a business (see 11b).
- Payments for hiring. Posting and searching are free at launch. Pricing is decided after real use.
- In-app payments, escrow or transaction processing.
- Complex ticketing and event-payment infrastructure.
- A fully automated AI recommendation engine.
- A requirement that NYSC officials manage every community.
- A separate alumni application.
- A mandatory community for every platoon.
- Nationwide physical recruitment of moderators.
- A guarantee that a verified member's listings or claims are legitimate.

## 2.3 Success measures

Instrument and monitor:

**Acquisition and activation**
- Account registrations.
- Registration completion rate.
- Percentage of new users who complete a basic profile.
- Verification submission and approval rates.
- Time from registration to first meaningful action.

**Social engagement**
- Daily and monthly active users.
- Posts, comments, likes and reposts per active user.
- Follow actions and mutual-follow rate.
- Percentage of users who return after their first week.
- Community joins and active participation.

**Discovery**
- Explore searches and result interactions.
- Listing views and saves.
- Event views and interest actions.
- Discovery of people and communities outside the user's immediate state or batch.

**Trust and safety**
- Reports per active user.
- Time to first review and resolution.
- Repeat-offender rate.
- Scam and impersonation reports.
- Appeals and overturned moderation decisions.

**Hiring**
- Businesses signed up, approved, and posting.
- Time from business sign-up to approval.
- Jobs posted, jobs with at least one application, and applications per job.
- Corpers with a complete hiring profile, and with "Open to work" on.
- Talent searches, invitations sent, and invitation-to-application rate.
- Applications shortlisted and marked hired. This is the number the business sponsor cares about.
- Chats started and reply rate.

**Retention**
- 7-day and 30-day retention.
- Retention across transitions from camp to PPA.
- Continued use after service completion.

Targets should be set after baseline usage data is available rather than inventing arbitrary launch targets.

# 3. Target Users and Personas

## 3.1 Prospective corps member

A person who has registered for NYSC but has not received deployment details or reported to camp.

**Needs**
- Create an account before camp.
- Discover public NYSC content.
- Learn from current and former corps members.
- Prepare for orientation camp.
- Add NYSC details as they become available.

**Access**
- Can browse permitted public content.
- Can complete a profile and submit details.
- Member-only actions remain restricted until verification where appropriate.

## 3.2 Corps member in orientation camp

A newly deployed member attending orientation camp.

**Needs**
- Find people from the same batch and camp.
- Share photos, experiences and stories.
- Follow other corps members.
- Discover camp updates, activities and useful information.
- Participate in discussions and polls.
- See relevant announcements and highlights.

This is a key acquisition and engagement stage because members are actively looking for connections and information.

## 3.3 Corps member serving at a PPA

A member who has completed orientation and started service.

**Needs**
- Stay connected with camp and batch friends.
- Discover people serving in the same state or LGA.
- Find accommodation and potential roommates.
- Buy and sell useful items.
- Share PPA and service experiences.
- Discover local activities and events.
- Participate in CDS-related communities.

## 3.4 Redeployed corps member

A member whose state of deployment changes.

**Needs**
- Update service information without creating another account.
- Discover communities in the new state.
- Find accommodation and local recommendations.
- Retain original batch and camp relationships.
- Have current and historical service details represented accurately.

## 3.5 Alumni

A person who has completed national service.

**Needs**
- Retain their account, posts and connections.
- Participate in their batch community.
- Find former campmates and friends.
- Share memories, advice and experiences.
- Participate in reunions and interest-based communities.
- Display completed-service status accurately.

## 3.6 Community moderator

A verified corps member appointed to manage a particular community.

**Needs**
- Review community reports.
- Remove content that violates community rules.
- Pin useful posts.
- Manage community information.
- Escalate serious issues to platform administrators.

A moderator is not automatically an NYSC official.

## 3.7 Platform administrator or trust-and-safety reviewer

An internal team member responsible for verification, business approval, reports, community governance, account actions and platform integrity.

## 3.8 Business (added in 2.0)

A company, school, shop, studio or other organisation that wants to hire corps members or alumni for full-time, part-time, contract, internship or gig work.

Needs:
- Post a job in a few minutes and receive applicants with a short, comparable profile.
- Find corpers by degree, school, skills and place, for example a chemical engineer in Lokoja.
- Talk to promising applicants without sharing a personal phone number first.

Fears and limits:
- A business is a separate account with its own login. It is not part of the social network: no feed, no follows, no communities.
- It must be approved by staff before it can post or search.
- It sees limited details of corpers until they apply.

# 4. Product Structure and Navigation

## 4.1 Main navigation

**Corper** (revised in 2.0). The mobile application has five primary navigation items:

| Navigation | Purpose |
|---|---|
| Home | Personalised social feed |
| Community | Batch, camp, state and interest-based communities |
| Jobs | Jobs from approved businesses, "Open to work", hiring profile and applications |
| Explore | Nationwide discovery and search |
| Profile | Personal identity, activity and NYSC history |

**Create** is a floating button on Home (and a Create post entry in the desktop sidebar). It opens the Create sheet: photo or video, discussion, question, poll, item, accommodation and event.

Notifications are an icon in the top bar of Home. **Messages** is an icon in the top bar of the Jobs screen, next to My applications. Both icons, and the Jobs tab, show an orange count of unread items.

**Business.** A business has its own five items:

| Navigation | Purpose |
|---|---|
| My jobs | The business's jobs, the free-job count, post a job |
| Applicants | Everyone who applied, with statuses and Message |
| Find talent | Search corpers who are open to work, invite to apply |
| Chat | Conversations with applicants |
| Business | Business profile, safety tips, sign out |

## 4.2 Information architecture

**Home**
- For You
- My Batch
- My State
- Followed accounts
- Relevant community highlights
- Important announcements

**Community**
- Official communities
- Member-created communities
- Community feed
- Discussions
- Members
- Pinned announcements

**Jobs** (corper)
- Open to work switch and hiring profile
- Jobs list with type filters
- Job detail and Apply
- My applications (statuses, withdraw)

**Create** (floating button on Home)
- Photo/video post
- Discussion
- Question
- Poll
- Sell an item
- Accommodation
- Create an event

**Explore**
- Trending
- For You
- Nationwide
- Marketplace
- Accommodation
- Events
- Communities
- Search and filters

**Business**
- My jobs and post a job
- Applicants (all jobs) and per-job applicants
- Find talent and invitations
- Chat
- Business profile

**Profile**
- Profile overview
- Posts
- Followers
- Following
- Communities
- NYSC journey and milestones
- Account and privacy settings

# 5. Registration, Onboarding and NYSC Verification

## 5.1 Onboarding principles

Onboarding should be progressive. Do not overwhelm users with a long form or require information they do not yet have.

A prospective corps member who has registered for NYSC but has not received a posting should still be able to create an account.

## 5.2 Recommended onboarding flow

1. Welcome and product introduction.
2. Account creation.
3. Basic profile setup.
4. NYSC journey information.
5. Verification submission or later completion.
6. Optional interest selection.
7. Suggested communities and feed setup.

## 5.3 Account creation

Supported initial methods:
- Email and password.
- Phone number with one-time passcode.
- Google sign-in, if supported by the implementation.

Required basic profile fields:
- Full name.
- Unique username.
- Profile photo (may be optional at initial registration).
- Email and/or phone contact for account recovery and security.

Users must accept the terms of service and privacy notice.

### Business sign-up (added in 2.0)

A business signs up from the welcome screen ("I'm hiring") with its own email and password, separate from any corper account. Required: business name, what it does, state, contact person, phone, work email, and a CAC number or website. It cannot post or search until staff approve it. Full rules are in section 11a.3.

## 5.4 NYSC information

Collect information as applicable:
- NYSC batch.
- Stream, where applicable.
- Call-up or service identifier, if required by the chosen verification process.
- State of deployment.
- Orientation camp.
- Current service stage.
- Current state and LGA, where relevant.
- Service status: awaiting deployment, in camp, serving, completed.

Do not collect unnecessary sensitive information. The final list of required verification fields must be reviewed against the actual verification method, privacy obligations and operational need.

## 5.5 Verification approach

Use a combination of:
1. Automated verification against an authorised source, if access is available and permitted.
2. Document-based verification.
3. Manual review by the platform team.

Do not assume that an official NYSC verification API exists or that the company has access to it. Confirm availability and permission before designing an integration.

If automated verification is unavailable, launch with controlled manual verification.

### Verification is separate from sign-up (agreed baseline)

Sign-up must not block access. A new user reaches the app immediately after creating an account, profile and NYSC journey details. Verification is a separate step the user starts later from the "Get verified" banner or from Profile.

- The user uploads a photo of the NYSC ID card issued at camp, plus the call-up number.
- An admin reviews it manually. Approval grants the verified badge and unlocks member-only features.
- The same ID photo is an additional requirement to apply as a community moderator.
- Only authorised verification staff can see the ID. Community moderators and admins of communities never can. It is deleted after the decision.

## 5.6 Verification states

| State | Meaning | Access |
|---|---|---|
| Unverified | No successful verification yet | Browse permitted public content; complete profile |
| Pending | Details submitted and awaiting review | Limited participation |
| Verified | Membership accepted | Full corps-member features |
| Rejected | Submission not accepted | Correct details and resubmit or appeal |
| Alumni | Service completed | Retain account and participate under alumni status |

The UI should explain the current state and the next action clearly.

## 5.7 Feature access by verification state

Recommended policy:
- Browse public Explore content: allowed.
- Create a basic account and profile: allowed.
- Follow users: allowed, subject to anti-spam safeguards.
- Join official NYSC communities: verified members only.
- Create member communities: verified members only.
- Publish marketplace and accommodation listings: verified members only.
- Create events as a corps-member organiser: verified members only.
- Apply for jobs and turn on "Open to work": verified members and alumni only, with a complete hiring profile (see 11a).
- Participate in restricted community spaces: verified members only.

The product may allow additional read-only access to public community content before verification.

## 5.8 Verification operations

The admin system must support:
- Review queues.
- View submitted information and permitted evidence.
- Approve or reject submissions.
- Record a reason for rejection.
- Request resubmission.
- Escalate uncertain cases.
- Maintain an audit trail of decisions.
- Limit access to identity documents to authorised staff.
- Define retention and deletion periods for verification evidence.

Verification documents must not be exposed publicly or to community moderators.

## 5.9 Redeployment and corrections

A redeployed member must not create a new account.

The user submits updated service information. The platform reviews or confirms the change and updates the relevant state and camp affiliations while retaining historical information.

The original batch and camp relationship should remain available where relevant.

# 6. Home Feed

## 6.1 Purpose

Home is the personalised view of what is happening across the user's social and NYSC circles.

The guiding distinction is:
- Home tells you what's happening.
- Community tells you where it's happening and who it's happening with.
- Explore tells you what's happening beyond your usual circles.

## 6.2 Feed filters

Recommended filters:
- For You.
- My Batch.
- My State.

Followed-account content must receive meaningful priority in Home. Following someone means the user wants to see that person's content.

## 6.3 Content sources

Home may contain:
1. Posts from followed accounts.
2. Relevant batch content.
3. Relevant camp content.
4. Relevant state content.
5. Posts from communities the user has joined.
6. Recommended content based on interests and activity.
7. Important announcements.

## 6.4 Feed ranking

Initial ranking should use understandable rules rather than a complex AI system.

Factors:
- Whether the author is followed.
- Relevance to batch, camp, state and joined communities.
- Recency.
- Meaningful engagement.
- User interest signals.
- Content quality and safety signals.

Engagement must not be the only ranking factor. Sensational or controversial content should not automatically dominate.

## 6.5 Lifecycle-sensitive content

During orientation camp, Home should surface useful camp-related content such as:
- Daily activities and schedules, when verified and available.
- Camp announcements.
- Parade or competition results, where appropriate.
- Winners and shout-outs.
- Camp experiences and photos.
- Relevant discussions and questions.

At night, lighter social content may naturally become more prominent, such as funny stories, photos and conversations. This is a product opportunity, not a requirement for a time-based algorithm at launch.

After camp, content should naturally include:
- PPA experiences.
- Accommodation and roommate requests.
- Apartment handovers.
- Items for sale.
- Local recommendations.
- Events and meetups.
- CDS experiences.

## 6.6 Feed quality rules

- Avoid showing the same post repeatedly.
- Limit excessive consecutive posts from the same author.
- Avoid flooding Home with near-identical event posts.
- Respect blocks, mutes and visibility settings.
- Label official or authorised announcements distinctly.
- Do not present unverified member claims as official information.

# 7. Community

## 7.1 Purpose

Community is where members participate in focused spaces organised around shared NYSC identity or interests.

Communities are feed-based, not chat-based. The product will not include community chat rooms or group messaging in the initial release.

## 7.2 Community types

### A. Platform-created official communities

These are created and managed by the platform.

Examples:
- Batch A 2026.
- Kano Orientation Camp.
- Kano Corps Members.

They are automatically suggested or joined based on verified NYSC details and the platform's membership rules.

Official communities must be protected from impersonation and duplicate member-created equivalents.

Members must not create duplicate official-sounding spaces such as "Batch A 2026 Official" or "Official Kano Orientation Camp" without authorisation.

### B. Member-created communities

Any verified corps member may create a community. The person does not need to be a platoon leader or hold an NYSC leadership position.

Examples:
- Tech Corpers.
- Batch A Football Community.
- Corps Members in Nasarawa LGA.
- Photographers in NYSC.
- Anime Fans.
- Roommate Groups.

## 7.3 Community creation requirements

The creation form should collect:
- Community name.
- Description or purpose.
- Category.
- Optional cover image.
- Visibility and joining settings.
- Basic community rules.

Initial safeguards:
- Limit the number of communities a user can create.
- Prevent impersonation of official NYSC spaces.
- Detect or review duplicate names.
- Require a clear purpose.
- Make the creator the initial administrator.
- Provide reporting for problematic communities.

The initial creation limit should be configurable by administrators.

## 7.4 Discovery and joining

Members can discover communities through:
- Explore.
- Search.
- Recommendations.
- Community suggestions.
- Direct invitations and shareable invitation links.

Discovery must not be limited to invitation-only access.

## 7.5 Community membership

A community may support:
- Open joining.
- Request-to-join, where appropriate.
- Invitation-based access, where justified.

The joining model should be visible before a user attempts to join.

## 7.6 Inside a community

Recommended sections:
- Feed.
- Discussions.
- Members.
- Pinned announcements.

The community feed supports:
- Photo and video posts.
- Discussions.
- Questions.
- Polls.
- Comments and likes on social posts.
- Reposts and sharing.
- Saving posts.

Community posts should be clearly associated with their community and author.

## 7.7 Official announcements and misinformation

A member's verified status does not make every claim they publish true.

A post claiming that a parade has been cancelled, for example, remains an ordinary member post unless an authorised source or moderator confirms it.

The platform should distinguish:
- Ordinary member posts.
- Community moderator notices.
- Platform announcements.
- Authorised official announcements, where the platform has a legitimate basis to designate them as such.

Only specifically authorised accounts should be able to publish content carrying an official authority label.

## 7.8 Community moderation governance

Communities should be run primarily by corps members, with platform oversight.

Being a platoon leader or holding another NYSC position must not automatically grant moderator status.

### Moderator recruitment

Candidates may:
- Apply.
- Be nominated by other members.
- Be recommended by the community.

The process should be remotely manageable; the company should not need to physically visit every camp or state.

Applicants may be asked to provide:
- Proof of NYSC membership.
- Relevant community participation history.
- Evidence of leadership or relevant experience, where applicable.

Collect only the evidence necessary and protect sensitive information.

### Selection and approval

The platform team reviews applications and makes the final appointment.

Community polls or voting may be introduced once a community has sufficient size and stability. Member voting should inform recommendations, not automatically confer authority.

Elections may be more appropriate after the initial camp period than during the early, potentially chaotic stage of a batch.

### Moderator permissions

Moderators may:
- Review community reports.
- Remove posts or comments that violate rules.
- Pin appropriate content.
- Manage community rules and descriptions.
- Escalate serious issues.

Moderator permissions apply only to assigned communities.

Moderators do not automatically have authority to:
- Issue platform-wide bans.
- Make official NYSC announcements.
- Access private user information.
- Override platform administrators.

Serious sanctions remain under platform-team control.

### Moderator accountability

- Members can report moderators.
- The platform team reviews moderator complaints.
- Moderator status is periodically reviewed.
- Moderators can be suspended or removed.
- A community can operate without a moderator while platform moderation remains available.

The exact structure of platoon-level communities is not settled and should not be assumed as a launch requirement.

# 8. Create and Publishing

## 8.1 Purpose

Create is the central publishing experience. It should let users select what they intend to share without presenting an unnecessarily complicated composer.

The composer begins with:

**"What would you like to share?"**

Two broad intentions:
1. Share something.
2. Offer or organise something.

## 8.2 Initial creation types

**Social content**
1. Photo/video post.
2. Discussion.
3. Question.
4. Poll.

**Listings and events** (revised in 2.0: corpers no longer share jobs)
5. Sell an item.
6. Accommodation.
7. Create an event.

Jobs are posted by approved businesses (see 11a.4).

## 8.3 Photo/video post

Fields and capabilities:
- Photo or video attachment.
- Caption.
- Optional location.
- Destination selection.
- Visibility selection.

## 8.4 Discussion

Supports:
- Text.
- Optional photo or video.
- Community or feed destination.
- Comments and reactions.

## 8.5 Question

Supports:
- Question text.
- Optional supporting media.
- Destination selection.
- Comments and reactions.

## 8.6 Poll

Supports:
- Poll question.
- Multiple answer options.
- Optional description.
- Optional media.
- Configurable poll duration, if implemented.
- One vote per eligible user per poll, unless a future poll type explicitly supports multiple selections.

Ordinary members may create polls. Moderator elections must use a controlled process managed by the relevant community administrators, not an unrestricted ordinary poll.

## 8.6a Share a job (replaced in 2.0)

Corpers can no longer share jobs. Approved businesses post jobs. See 11a.4 for the fields and rules, which keep everything this section used to require (pay shown, never ask applicants to pay) and add a closing date and in-app applications.

## 8.7 Sell an item

Suggested fields:
- Item title.
- Photos.
- Price in Nigerian naira.
- Description.
- Item condition.
- Location.
- Contact method.
- Listing status.

## 8.8 Accommodation

Suggested fields:
- Property or accommodation title.
- Photos.
- Location.
- Accommodation type.
- Rent or price.
- Relevant fees.
- Description.
- Availability.
- Contact method.
- Listing status.

The form should make recurring rent and additional fees clear so users do not mistake one for another.

## 8.9 Event creation

Suggested fields:
- Event title.
- Description.
- Cover image.
- Date and time.
- Location.
- Organiser information.
- Optional external registration link or contact details.

## 8.10 Publishing destinations

A creator may choose to publish a social post to:
- Home/public feed.
- A selected community.
- Both, where the user's permissions and visibility settings allow.

The same underlying post should be referenced in each relevant surface. The platform must not create duplicate records merely because a post appears in Home, a community and Explore.

Structured listings should also surface in their relevant Explore category and may appear in relevant feeds without creating duplicate listings.

## 8.11 Future creation types

Potential later additions include:
- Service offers.
- Business promotions.
- Lost-and-found notices.

These are not launch requirements and should be added only when there is demonstrated user need.

# 9. Social Interactions and Relationships

## 9.1 Follow model

Follow is the only social relationship action in the initial release.

There is no separate Connect button or connection request.

Following someone means:

**"I want to see your content on my screen."**

Followed accounts receive priority in the user's Home feed.

## 9.2 Mutual follows

If User A follows User B and User B follows User A, the relationship is considered a mutual follow.

This is a derived state, not a separate action or feature.

## 9.3 Relationship lists

Profiles should show:
- Followers: people who follow this user.
- Following: people this user follows.

The intersection of those two lists represents mutual follows.

## 9.4 Social actions

For ordinary social posts:
- Like.
- Comment.
- Repost.
- Share.
- Save.

For structured listings:
- Like.
- Repost or share.
- Save.

**Listings do not have comments.** This is an explicit product decision.

## 9.5 Direct messaging (revised in 2.0)

There is no direct messaging between corpers and no group chat. The only chat is between a corper and a business, started by the business after an application (see 11b). Follow remains the only relationship between corpers, and businesses are outside the social graph.

# 10. Explore and Nationwide Discovery

## 10.1 Purpose

Explore is an intentional discovery surface. It must not be restricted to the user's current batch, camp or state.

Users should be able to see what is happening across Nigeria and then narrow results using filters.

## 10.2 Explore sections

Recommended sections:
- For You.
- Trending.
- Nationwide.
- Marketplace.
- Accommodation.
- Events.
- Communities.

Jobs have their own navigation item and are no longer an Explore section (revised in 2.0).

## 10.3 Search coverage

Global search should cover:
- People.
- Posts.
- Communities.
- Jobs (from approved businesses).
- Marketplace listings.
- Accommodation.
- Events.
- Locations.

Search by corpers' degree, school and skills is not part of member search. It is the business Find talent screen (11a.8).

## 10.4 Filters

Depending on the selected content type, filters may include:
- State.
- LGA.
- Batch.
- Category.
- Date or recency.
- Listing status.
- Price range, for relevant listings.

## 10.5 Nationwide discovery

A member in one state must be able to discover:
- Posts from another state.
- Communities in another state.
- Accommodation in a destination state.
- Marketplace listings elsewhere.
- Events across Nigeria.

A redeployed member should be able to explore their destination state before or while updating their service information.

Explore should support both personalised recommendations and intentional search.

# 11. Marketplace and Accommodation

## 11.1 Purpose

Marketplace and accommodation sit beside jobs in the opportunity pillar. They carry equal weight with the social pillar.

They allow corps members to offer and discover useful items and accommodation. Jobs follow their own rules (11a).

## 11.2 Listing detail

A listing detail page should show:
- Photos.
- Title.
- Description.
- Price and relevant fees.
- Location.
- Condition or accommodation type.
- Listing date.
- Seller or advertiser profile.
- Member verification status.
- Availability status.
- Save and share actions.
- Contact options.
- Report listing action.
- Safety reminder.

## 11.3 Contacting the advertiser

Contact occurs externally through WhatsApp or phone call, according to the listing owner's selected contact options.

The phone number must not be exposed automatically. The owner chooses which contact methods to enable.

For WhatsApp, open a conversation with a prefilled contextual message, for example:

"Hello, I saw your [listing title] on the NYSC app. Is it still available?"

This section applies to items and accommodation. Jobs do not use WhatsApp or phone contact: corpers apply in the app and the business may start a chat (11a, 11b) (revised in 2.0).

No in-app messaging is required for items and accommodation.

## 11.4 Listing status

The owner should be able to mark a listing:
- Available.
- Sold.
- Rented.
- Closed or unavailable.

Job statuses are in 11a.4.

Listings may also have an expiry or renewal mechanism. Exact expiry duration should be configurable.

## 11.5 Listing interactions

Listings support:
- Likes.
- Reposts or sharing.
- Saves.

Listings do not support comments.

## 11.6a Job safety (moved in 2.0)

Job safety guidance is in 11a.10.

## 11.6 Accommodation safety

Display clear warnings encouraging users to:
- Inspect the property.
- Verify the advertiser's identity and authority to rent.
- Confirm the tenancy terms and all fees.
- Avoid sending deposits before appropriate verification.
- Report suspicious listings.

Member verification is not a guarantee that the property or advertiser is legitimate.

# 11a. Jobs and Hiring (added in 2.0)

## 11a.1 Purpose

Help corps members and alumni get work, and help businesses find them, without building a heavy recruiting tool. Everything is deliberately simple: one kind of business account, one kind of job post, one short application, four statuses, one chat.

## 11a.2 Two kinds of account

| | Corper | Business |
|---|---|---|
| Who | A prospective, serving or former corps member | A company, school, shop, studio or organisation |
| Sign-up | Email, phone or Google, then NYSC details and verification | Email and password, then business details and staff approval |
| Social network | Yes: feed, follows, communities, posts | No: no feed, follows, communities or posts |
| Posts jobs | No | Yes, once approved |
| Applies for jobs | Yes, once verified and with a hiring profile | No |
| Searches corpers | No | Yes, once approved |
| Chat | Replies to businesses | Starts chats with applicants |

One person who is both a corper and runs a business uses two accounts, with two emails. Switching between roles in one login is not part of the first release.

## 11a.3 Business sign-up and approval

Fields: business name, what the business does (a sentence or two), state, contact person, phone, work email, and a CAC number or website. The phone and email are private and used by staff only.

States:
- **Pending:** submitted, waiting for staff. The business can sign in and sees a status screen. It cannot post, search or message.
- **Approved:** can post jobs, search talent and chat with applicants.
- **Rejected:** told why, by email and on the status screen. It may submit corrected details.
- **Suspended:** open jobs close, nothing can be posted or sent, existing chats become read-only. The business is told why and can appeal.

Staff check once: the registration number or website exists and matches the name, the email is a work address, the description does not ask people to pay, and the phone works. The target is a decision within two working days. A sign-up with no registration number, or with fee wording, is shown to staff with a warning.

A business has one login. Team members are not part of the first release.

## 11a.4 Posting a job

Fields: title, type (full-time, part-time, contract, internship, gig), **pay and pay period (required)**, state, area or town, **closing date (required, at most 60 days away)**, and a description of at least 20 characters. The business name and badge come from the business profile.

Rules:
- Only approved businesses can post.
- **Three open jobs are free** per business. A fourth needs one to be closed or filled. Pricing beyond that is decided after real use.
- A job goes live at once. Posts and edits run the scam-phrase check ("registration fee", "pay to apply", "send deposit first"). Blocked phrases stop the post with an explanation. Flagged phrases publish for staff review.
- Applicants are never asked to pay. A confirmed pay-to-apply scam suspends the business and removes its jobs (one strike).
- A job with 3 or more reports from different members is hidden until staff review it.
- A job closes by itself on its closing date. The business can also close it, mark it filled, or reopen it while the closing date is in the future and the free-job limit allows.

Job statuses: **Open, Filled, Closed, Expired**, and Hidden while under review.

## 11a.5 Applying

A corper can apply when:
- they are verified (serving, awaiting deployment, or alumni),
- their hiring profile is complete (11a.6),
- the job is open and its closing date has not passed, and
- they have not applied already.

The first time, tapping Apply opens the hiring profile form, then returns to the application. The application sends the profile and an optional note of up to 300 characters.

What the business sees: full name, photo, degree, school, skills, state, batch, service status, the verified badge, the note, and when they applied. It never sees phone number or email.

Limits: ten applications per corper per day. A corper can withdraw while the status is New or Shortlisted, and can apply again later while the job is open.

## 11a.6 Hiring profile

A hiring profile is separate from the social profile and has its own form.

Fields: **degree or course** (required), **school** (required), **skills** (one to eight, required), availability (available now, after my service year, weekends only), town or city (optional) and an **Open to work** switch.

The profile is needed to apply and to turn on Open to work. Nothing in it is required to use the social side. It never includes a CV file. Phone and email are never shown to businesses.

## 11a.7 Application statuses

| Status | Meaning | Set by |
|---|---|---|
| New | Just received | System |
| Shortlisted | The business is interested | Business |
| Not selected | The business is not taking it further | Business |
| Hired | The business hired this corper | Business |
| Withdrawn | The corper withdrew | Corper |

The corper sees the status and is notified when it changes. Not selected and Hired are final. A business can move New to Shortlisted, Not selected or Hired, and Shortlisted to Not selected or Hired.

## 11a.8 Finding talent

Only approved businesses can search. Only corpers who are verified, have a complete hiring profile and have **Open to work** on appear.

Filters: degree or course, school, skill, and place (state or town). Results show limited details: first name and last initial, photo, degree, school, skills, state, town, batch and service status. The full name appears after the corper applies to one of the business's jobs.

Rules:
- A business cannot see phone, email, or whether a corper is on other platforms.
- There is no export and no bulk action.
- Turning Open to work off removes the corper from search at once.
- A corper who blocks a business never appears to it.
- Searches are rate limited, and each result view is not recorded against the corper.

## 11a.9 Invitations

A business can **invite** a corper in search results to apply to one of its open jobs. The corper is notified, sees the job marked "Invited", and can apply or ignore it. An invitation does not open a chat: chat needs an application. A business can send up to 20 invitations a day and cannot invite the same corper to the same job twice.

## 11a.10 Job safety

Show clear warnings to corpers:
- Never pay a fee to get a job or interview.
- Businesses are checked once, but still be careful, and confirm the business exists before sharing documents.
- Be wary of pay that looks too good to be true.
- Report anything that asks for money.

Fake-job and pay-to-apply reports receive priority review. A business that was approved is not guaranteed to be honest, and the platform says so.

# 11b. Chat between Corpers and Businesses (added in 2.0)

## 11b.1 Rules

- Chat exists **only between a corper and a business**, about one job.
- The **business starts it**, from an applicant, and only while the application is New, Shortlisted or Hired. The corper can reply but cannot start a chat.
- Text only, up to 1,000 characters a message. No files, voice or video at launch. Links show the existing link warning.
- A chat becomes read-only when the application is Not selected or Withdrawn, or when either side is suspended or blocked.

## 11b.2 Safety

- Either side can **block** the other or **report** the chat. Blocking ends the chat.
- Staff can read a chat **only after it is reported**, and each read is recorded in the audit log.
- Rate limits stop floods: a business can start a limited number of new chats a day, and messages per minute are capped.
- A business that harasses an applicant can be suspended like any other account.

## 11b.3 Retention

Messages are deleted 90 days after the last message in the chat. A reported chat is kept until the case closes. Deleting an account removes that person's messages from the chat, as the export and deletion rules require.

## 11b.4 What it is not

No typing indicators or read receipts, no group chat, no chat between corpers, no chat before an application. The product can revisit these after real use.

# 12. Events

## 12.1 Purpose

Events support the social and community experience, including:
- Batch reunions.
- Football competitions.
- CDS outreach activities.
- Hangouts.
- State corps-member meetups.
- Birthdays and celebrations.
- Post-service reunions.

## 12.2 Event detail page

Display:
- Event title and description.
- Cover image.
- Date and time.
- Location and map where available.
- Organiser profile.
- Interested and Going actions.
- Share action.
- Report event action.
- External registration link or contact details, if supplied.

## 12.3 Event management

The organiser should be able to:
- Edit event details.
- Change date, time or location.
- Cancel the event.
- Mark it completed.

Users who indicated interest or Going should receive relevant updates when important event details change.

## 12.4 Initial scope

Do not build complex ticketing, payments or in-app registration infrastructure initially. External registration links are sufficient.

# 13. Notifications

## 13.1 Purpose

Notifications bring users back to relevant activity without overwhelming them.

## 13.2 Notification categories

**Social**
- New follower.
- Like.
- Comment.
- Repost.
- Mention.

**Community**
- Important announcement.
- Pinned post.
- Community invitation.
- Relevant community update.

**Service**
- Important camp update.
- State-level announcement.
- Relevant CDS update, where supported.

**Hiring** (added in 2.0)
- Corper: application status changed, invited to apply, new message from a business, a saved job closing soon.
- Business: new application, new message from an applicant, business approved, rejected or suspended, a job is closing soon or has closed.

**Listings and events**
- Listing interest, if implemented.
- Listing expiry or renewal reminder.
- Event changes.
- Event reminders, if enabled.

## 13.3 Notification centre

Provide an in-app notification history with filters:
- All.
- Social.
- Communities.

Service and platform-critical notifications should be visually distinguished even if they appear in the All view.

## 13.4 Push and email

Initial recommendation:
- In-app notifications.
- Push notifications for selected meaningful activity.
- Email for account security, verification and important account notices.

Do not send a push notification for every like. Aggregate frequent activity where appropriate.

## 13.5 User controls

Users should be able to:
- Enable or disable push notifications.
- Configure social notifications.
- Configure community notifications.
- Mute individual communities.
- Configure quiet hours.
- Control optional email notifications.

Critical account-security notices may be exempt from ordinary promotional notification preferences where legally and operationally appropriate.

# 14. Safety, Trust and Moderation

## 14.1 Reporting

Reporting should be available from relevant content and profile surfaces.

Users can report:
- Users.
- Posts.
- Comments.
- Communities.
- Community moderators.
- Businesses.
- Jobs.
- Chats (reporting a chat lets staff read it).
- Marketplace listings.
- Accommodation listings.
- Events.

Report reasons should be context-specific and may include:
- Harassment or bullying.
- Impersonation.
- Scam or fraud.
- Spam.
- Inappropriate content.
- Misinformation presented as official information.
- Threats or harmful behaviour.
- Other, with an optional explanation.

Users may attach supporting evidence where appropriate.

## 14.2 Blocking

Blocking should prevent further interaction between the accounts and hide the blocked person's content from the blocker's experience. Reciprocal visibility and interaction behaviour must be defined consistently in implementation.

## 14.3 Muting

Muting hides a person's content from the user's feed without notifying the muted person. It does not automatically constitute a report or block.

## 14.4 Moderation workflow

1. User submits a report.
2. Report enters the moderation queue.
3. Automated checks may prioritise or flag urgent cases.
4. A human reviewer assesses the report.
5. The reviewer closes the report or takes an appropriate action.
6. The action and rationale are recorded.
7. The affected user may be notified where appropriate.
8. An appeal route is provided for significant moderation actions.

## 14.5 Moderation actions

Depending on severity:
- No action.
- Content warning or restriction.
- Remove content.
- Temporarily restrict an account.
- Suspend an account.
- Permanently ban an account.
- Remove a community.
- Suspend or remove a moderator.
- Escalate serious matters to the platform's designated team.

Actions should be proportionate and auditable.

## 14.6 Moderation responsibilities

**Community moderators**
- Handle ordinary community-level reports.
- Remove rule-breaking community content.
- Pin or correct community information.
- Escalate serious issues.

**Platform moderation team**
- Review serious reports.
- Review moderator complaints.
- Handle repeated violations.
- Review suspicious listings and communities.

**Platform administrators**
- Manage verification and account status.
- Handle appeals and serious sanctions.
- Manage official communities and authorised announcements.
- Oversee platform-wide governance.

## 14.7 Scam handling

Scam reports, especially involving accommodation and sales, should receive priority review.

The platform should not claim to guarantee transactions or verify property ownership merely because an advertiser has a verified member badge.

### Light scam protection (agreed baseline for launch)

Keep protection light. Add heavier controls only if abuse data shows a need.

1. **Required fields.** Jobs need pay, location and a closing date, and come from an approved business. Rentals list rent and one-off fees separately.
2. **Safety reminder** on every job, item and accommodation listing.
3. **Easy reporting** with a "asks for money" reason. Scam reports are reviewed first.
4. **Keyword check at publish.** Flag or block listings with phrases such as "registration fee", "pay to apply" or "send deposit first".
5. **New-account limit.** New corper accounts may keep 1–2 active item or accommodation listings until they have a clean record. A business can have three open jobs.
6. **One strike.** A confirmed pay-to-apply scam removes the listing and suspends the account (for a business, the account and all its jobs).
7. **Auto-hide on reports.** A listing or job with 3 or more reports is hidden until a person reviews it.
8. **Business approval (added in 2.0).** Staff check every business once (registration, website, email, phone) before it can post. This replaces the earlier plan to let any verified corper post jobs.

Not at launch: scam-score models, automatic CAC lookups.

## 14.8 Appeals

Users should have a way to appeal significant moderation decisions. Appeals should be reviewed by someone other than the original decision-maker where practical.

## 14.9 Safety education

Display contextual safety guidance, especially around:
- Accommodation.
- Marketplace transactions.
- External contact.
- Meetups and events.
- Requests for personal information.

# 15. Profile and NYSC Journey

## 15.1 Profile information

A profile may contain:
- Profile photo.
- Name.
- Username.
- Bio.
- Interests.
- Followers count.
- Following count.
- Posts.
- Communities.
- NYSC information.
- Service status.
- Journey milestones.

## 15.2 NYSC information

Potential profile details:
- Batch and stream.
- Camp history.
- Current state and LGA.
- Service status.
- Redeployment history, where relevant.

PPA details and sensitive posting information should be private by default. Users control the visibility of personal service information.

## 15.3 Timeline and milestones

Suggested milestones:
- Joined NYSC.
- Received deployment.
- Reported to camp.
- Completed orientation.
- Posted to PPA.
- Redeployed.
- Completed service.

Verified milestones must be distinguishable from optional personal milestones added by the user.

## 15.3a Hiring profile (added in 2.0)

A separate form with degree or course, school, skills, availability, town or city and the Open to work switch (see 11a.6). It is visible to businesses only as described in 11a.5 and 11a.8, and never as a public web page. It is not part of the public profile that other corpers see.

## 15.4 Other people's profiles

A public profile may show:
- Shared journey information.
- Public posts.
- Communities.
- Followers and following.
- Follow action.
- Verification or alumni status.

Visibility must respect the profile owner's privacy settings.

# 16. Privacy, Account Controls and Data Protection

## 16.1 Privacy controls

Users should control visibility of:
- Profile information.
- Service information.
- Posts.
- Followers and following lists.
- Location information.

Precise location and PPA details must not be public by default.

**Hiring profile (2.0).** Businesses see a corper's hiring profile only when the corper applies, or when the corper turns on Open to work (then in limited form). The corper can turn it off at any time. There is no public hiring page. Phone and email are never shared.

## 16.2 Account controls

Users should be able to:
- Edit profile information.
- Change profile picture.
- Change account credentials.
- Manage notification preferences.
- Deactivate account.
- Request account deletion.
- Request or download personal data, subject to applicable requirements.

## 16.3 Data minimisation

Hiring adds personal data: degree, school, skills, applications and chat messages. Collect only what 11a and 11b list, delete chat messages after 90 days, and include hiring data in data export and account deletion.


Collect only information necessary to provide the service, verify membership, protect the platform or meet applicable obligations.

Identity documents and verification evidence must have restricted access and defined retention rules.

## 16.4 Security

Engineering should implement:
- Secure authentication and session management.
- Appropriate password storage.
- Rate limiting and abuse protection.
- Secure document upload and access controls.
- Audit logs for privileged actions.
- Protection against common web and mobile application vulnerabilities.
- Secure handling of external contact information.

Legal and privacy requirements should be reviewed for the Nigerian operating context before launch.

# 17. Alumni and Post-Service Experience

## 17.1 Account continuity

Passing out does not terminate the account.

The member retains:
- Profile.
- Posts and media, subject to normal retention and deletion rules.
- Followers and following.
- Communities.
- Batch and camp relationships.
- Service timeline and memories.

## 17.2 Status transition

The user's status changes to Service Completed or Alumni once completion is confirmed or appropriately recorded.

The platform should distinguish current corps members from alumni.

## 17.3 Alumni participation

Alumni can:
- Participate in their batch communities.
- Remain connected with former campmates.
- Share experiences and advice.
- Join interest-based communities.
- Discover and participate in reunions and events.

Alumni must not be represented as currently serving corps members.

## 17.4 No separate alumni app

The alumni experience remains within the same product and account.

# 18. Platform Administration Dashboard

## 18.1 Overview

A separate web-based administration dashboard is required for internal platform operations.

## 18.2 Main modules

| Module | Responsibilities |
|---|---|
| Overview | Membership, activity, reports and operational metrics |
| Verification | Pending, approved and rejected applications |
| Businesses | Business sign-ups: approve, reject, suspend, reinstate, with a reason (added in 2.0) |
| Members | Accounts, restrictions, suspensions and appeals |
| Communities | Official and member-created communities |
| Moderation | Reports involving users, posts, listings and moderators |
| Announcements | Platform and authorised community notices |
| Marketplace | Suspicious or reported listings, items, accommodation and jobs |
| Events | Reported events and administrative actions |
| Analytics | Engagement, retention and usage trends |
| Camp schedules | Daily camp schedule items shown on members' Home during camp |
| Guides | Create, edit, publish, archive and reorder guides by service stage, and edit each camp's guide |
| Support | Contact-form tickets and replies |
| Content | Terms, privacy, about, guidelines, safety and FAQ pages |
| Roles and permissions | Admin accounts, custom roles and permission assignment (super admin) |

## 18.3 Verification management

Administrators can:
- Review submissions.
- Approve or reject verification.
- Request additional evidence.
- Record decision reasons.
- Review resubmissions and appeals.
- Inspect verification history.

## 18.4 Community management

Administrators can:
- Create and archive official communities.
- Correct community information.
- Appoint or remove moderators.
- Review member-created communities.
- Resolve duplicate or impersonating communities.
- Review moderator complaints.
- Authorise official announcements where appropriate.

## 18.5 Announcement permissions

The platform must distinguish platform announcements, community moderator notices and authorised official announcements.

An ordinary verified member must not be able to make a post appear to be an official NYSC announcement.

## 18.6 Auditability

Privileged actions should record:
- Actor.
- Action.
- Target.
- Timestamp.
- Reason, where applicable.
- Relevant before-and-after state.

Access to sensitive member information must be role-restricted.

# 19. Content Visibility and Distribution Rules

## 19.1 Visibility options

Recommended post visibility:
- **Public:** Eligible for nationwide Explore discovery.
- **Followers:** Visible to the author's followers.
- **Community:** Visible within the selected community.

The final implementation must define how community posts interact with public sharing and cross-posting.

## 19.2 Distribution principles

- Followed accounts receive priority in Home.
- Batch, camp and state relevance influence Home.
- Community content is surfaced in the relevant community and may be highlighted in Home.
- Explore supports nationwide discovery.
- Private or restricted content must not leak into public search or recommendations.
- Blocks, mutes and moderation restrictions must be respected across all surfaces.

## 19.3 Trending

Trending should be based on meaningful activity over a relevant period, with spam and manipulation controls. Popularity must not override safety or visibility rules.

# 20. Non-functional Requirements

## 20.1 Performance

- Core screens should load quickly under typical mobile network conditions.
- Feed pagination should avoid loading excessive content at once.
- Media should be optimised for mobile data usage.
- Image and video uploads should provide progress and failure feedback.
- Search should return useful results without unnecessary delays.

Exact performance targets should be established during technical design and validated through testing.

## 20.2 Reliability

- Core account, feed and community functions should be monitored.
- Failed uploads should be recoverable where practical.
- Important user actions should not silently fail.
- Backups and recovery procedures should be defined.

## 20.3 Scalability

The architecture should accommodate growth across:
- Multiple concurrent batches.
- Multiple orientation camps.
- All states and relevant LGAs.
- Large public feeds.
- High-volume media.
- Member-created communities.

## 20.3a Responsive layout

Mobile is the primary experience, since most corps members will use a phone. The same screens adapt to tablet and desktop: phone has a bottom navigation and sheets, tablet adds a left rail and dialogs, desktop adds a right column with search, trending and people to follow. The admin dashboard is desktop first.

## 20.4 Accessibility and usability

- Clear labels and readable typography.
- Accessible contrast and touch targets.
- Helpful empty states.
- Clear error messages.
- Consistent navigation.
- Forms that work on common mobile screen sizes.
- Avoidance of unnecessary steps.

## 20.5 Mobile data awareness

Because users may rely on mobile data:
- Optimise image sizes.
- Avoid automatic high-resolution video playback.
- Consider data-saving controls.
- Load media progressively.
- Avoid unnecessary background refreshes.

# 21. Initial Release Scope and Phasing

## Phase 1 — Product foundation
- Account registration and authentication.
- Basic profile.
- NYSC information.
- Verification workflow.
- User privacy and account settings.
- Official community creation rules.

## Phase 2 — Core social experience
- Home feed.
- Follow and mutual-follow logic.
- Photo/video posts.
- Discussions.
- Questions.
- Polls.
- Comments, likes, reposts and saves on social posts.
- Community feed and membership.
- Member-created communities.
- Explore and nationwide search.

## Phase 3 — Trust and operational controls
- Reporting.
- Blocking and muting.
- Moderation queues.
- Admin dashboard.
- Community moderator permissions.
- Verification management.
- Listing safety and review workflows.

## Phase 4 — Opportunities and utility
- Marketplace listings.
- Accommodation listings.
- External WhatsApp and phone contact.
- Listing saves, likes and sharing.
- Listing status management.
- Events and event updates.

## Phase 4a — Hiring (added in 2.0)
- Business accounts and staff approval.
- Jobs posted by approved businesses, with closing dates and the free-job limit.
- Hiring profile, Open to work, applications and statuses.
- Talent search and invitations.
- Chat between businesses and applicants.
- Reporting, blocking and the audit trail for businesses and chats.

## Phase 5 — Engagement and lifecycle enhancements
- Notification centre.
- Push notification preferences.
- Improved feed ranking.
- More advanced recommendations.
- Alumni status and journey refinements.
- Analytics and product optimisation.

Some work can run in parallel, but dependencies must be respected. For example, official community membership depends on reliable NYSC information and verification.

# 22. Functional Requirements Summary

| ID | Requirement | Priority |
|---|---|---|
| AUTH-01 | Users can register using supported account methods | Must |
| AUTH-02 | Users can create and edit a basic profile | Must |
| AUTH-03 | Users can register before receiving all NYSC details | Must |
| VER-01 | Users can submit NYSC verification details | Must |
| VER-02 | Admins can review and decide verification submissions | Must |
| VER-03 | Verification status controls restricted features | Must |
| VER-04 | Users can correct or appeal rejected submissions | Should |
| VER-05 | Redeployed users can update service information without a new account | Must |
| HOME-01 | Users see a personalised Home feed | Must |
| HOME-02 | Followed accounts receive feed priority | Must |
| HOME-03 | Home offers For You, My Batch and My State filters | Should |
| SOC-01 | Users can follow and unfollow other users | Must |
| SOC-02 | Mutual follows are derived from follower/following relationships | Must |
| SOC-03 | Social posts support likes, comments, reposts and saves | Must |
| COM-01 | Platform can create protected official communities | Must |
| COM-02 | Verified members can create member communities | Must |
| COM-03 | Communities are feed-based, not chat-based | Must |
| COM-04 | Communities support posts, discussions, members and pinned notices | Must |
| COM-05 | Platform can appoint and remove community moderators | Must |
| CRT-01 | Users can create photo/video posts | Must |
| CRT-02 | Users can create discussions, questions and polls | Must |
| CRT-03 | Verified users can create marketplace listings | Must |
| CRT-06 | Approved businesses can post jobs (corpers cannot) (revised in 2.0) | Must |
| CRT-04 | Verified users can create accommodation listings | Must |
| CRT-05 | Verified users can create events | Should |
| LST-01 | Listings support likes, repost/share and saves | Must |
| LST-02 | Listings do not support comments | Must |
| LST-03 | Listing owners can update listing status | Must |
| LST-04 | Item and accommodation listings can link to external WhatsApp or phone contact (revised in 2.0) | Must |
| EXP-01 | Explore supports nationwide discovery | Must |
| EXP-02 | Search covers people, posts, communities and listings | Must |
| EXP-03 | Explore supports relevant state, LGA, batch and category filters | Should |
| EVT-01 | Users can view event details and indicate interest | Should |
| EVT-02 | Organisers can update or cancel events | Should |
| NTF-01 | Users have an in-app notification centre | Must |
| NTF-02 | Users can configure optional notification categories | Should |
| SAFE-01 | Users can report users and content | Must |
| SAFE-02 | Users can block and mute accounts | Must |
| SAFE-03 | Admins can review reports and apply sanctions | Must |
| SAFE-04 | Significant moderation decisions support appeals | Should |
| PROF-01 | Profiles show NYSC status and relevant journey details | Must |
| PROF-02 | Users control visibility of sensitive profile information | Must |
| ALM-01 | Accounts remain active after service completion | Must |
| ALM-02 | Alumni status is distinguishable from current service status | Must |
| ADM-01 | Admin dashboard supports member and verification management | Must |
| ADM-02 | Admin dashboard supports community and moderation management | Must |
| ADM-03 | Privileged administrative actions are auditable | Must |
| ADM-04 | Admins can approve, reject, suspend and reinstate businesses with a reason | Must |
| HIR-01 | A business can sign up with its own account and is pending until approved | Must |
| HIR-02 | Only approved businesses can post jobs, search talent and start chats | Must |
| HIR-03 | A job needs pay, a closing date and a description, and closes by itself on its closing date | Must |
| HIR-04 | A business has three open jobs free, and a fourth is refused until one is closed | Must |
| HIR-05 | Job posts and edits run the scam-phrase check | Must |
| HIR-06 | A corper has a hiring profile (degree, school, skills, availability, Open to work) | Must |
| HIR-07 | A verified corper with a complete hiring profile can apply with one tap and an optional note | Must |
| HIR-08 | Applications have the statuses New, Shortlisted, Not selected, Hired and Withdrawn, and the corper is told when they change | Must |
| HIR-09 | A corper can withdraw an application while it is New or Shortlisted | Must |
| HIR-10 | A business can search corpers who are Open to work by degree, school, skill and place, and sees limited details | Must |
| HIR-11 | A business can invite a corper to a job, limited to 20 a day | Should |
| HIR-12 | A business starts a chat with an applicant, and a corper can reply but not start one | Must |
| HIR-13 | Chat is text only, deletable after 90 days, and supports block and report | Must |
| HIR-14 | Staff can read a chat only after it is reported, and the read is audited | Must |
| HIR-15 | Phone and email of corpers are never shown to businesses | Must |
| HIR-16 | A confirmed pay-to-apply scam suspends the business and removes its jobs | Must |
| HIR-17 | Corpers can limit what businesses see by turning Open to work off at any time | Must |
| HIR-18 | Hiring data is included in data export and account deletion | Must |

# 23. Explicit Product Decisions

The following decisions were established during product discovery and form the current baseline:

1. The product is an NYSC social network and a hiring platform with two equal pillars (revised in 2.0). Jobs are posted by approved businesses. Corpers apply in the app. There is no interview scheduling, CV file storage or team accounts.
2. The corper navigation consists of Home, Community, Jobs, Explore and Profile. Create is a floating button on Home. A business has its own navigation (revised in 2.0).
3. Home is personalised and gives meaningful priority to followed accounts.
4. Explore is nationwide and is not limited to the user's state or batch.
5. Official batch, camp and state communities are platform-created and protected.
6. Verified corps members can create their own communities without needing an NYSC leadership position.
7. Communities are feed-based; no community chat is included initially.
8. Community moderators are not automatically NYSC officials.
9. Being a platoon leader does not automatically grant moderator privileges.
10. Moderator appointments are approved by the platform, with member recommendations or voting potentially introduced later.
11. Create supports photo/video posts, discussions, questions, polls, item listings, accommodation and events. Corpers do not post jobs (revised in 2.0).
12. Structured listings are distinct from ordinary social posts that happen to mention an item or apartment.
13. Listings can surface in multiple app locations without duplicating the underlying record.
14. Social posts support comments; marketplace and accommodation listings do not.
15. Follow is the only social relationship action initially. Mutual follow is derived from reciprocal follows.
16. There is no separate Connect button or connection request.
17. The only in-app messaging is chat between a corper and a business, started by the business after an application (revised in 2.0). There is no other direct messaging and no group chat.
18. Item and accommodation contacts use external WhatsApp or phone options selected by the listing owner. Jobs use in-app applications and chat (revised in 2.0).
19. Phone numbers are not exposed automatically.
20. Passing out does not delete or terminate an account; the member transitions to alumni status.
21. A redeployed member updates their existing account rather than creating a new one.
22. PPA and sensitive location details are private by default.
23. Verification confirms membership, not the truth of every claim or the legitimacy of every listing.
24. The platform team retains oversight of official communities, verification, serious moderation and moderator appointments.
25. There are two account types, corper and business, with separate logins. A person who is both uses two accounts.
26. Businesses are outside the social network: no feed, follows, communities or posts.
27. Staff approve every business once before it can post, search or chat. Rejected businesses can resubmit.
28. Each business has three open jobs free. Payments and pricing are not part of the first release.
29. A job needs pay and a closing date, and closes by itself.
30. The hiring profile (degree or course, school, skills, availability, town, Open to work) is required only to apply or to appear in search. It is never public and never includes a CV file.
31. Businesses can search only corpers who are Open to work, see limited details, and can invite them to apply.
32. Applications carry a short note and one of five statuses. The corper sees them.
33. Chat is text only, between a corper and a business, started by the business after an application, kept 90 days after the last message, with block and report.
34. Staff read a chat only after it is reported, and the read is audited.
35. Existing sample jobs shared by corpers are not migrated. The app has not launched, so there is no real data to convert.
36. Hiring and social are built in that order: hiring features before the admin app resumes. The admin app gains a Businesses screen.
37. Talentng is a separate product. It may be linked later, but it is not part of this release.

# 24. Recommendations and Items to Validate

**Decision:** no Home feed quota at launch. Launch, observe what the feed looks like, and add a mix cap only if needed. Explore stays uncapped. Candidate rule if needed: listings and events at most about 4 in 10 Home items, jobs at most about 1 in 10, no two listings back to back.


These recommendations should guide implementation but require confirmation where noted.

## 24.1 Verification source and evidence
- Confirm whether any authorised NYSC verification integration is available.
- If not, define acceptable documents and a manual review procedure.
- Confirm which identifiers are necessary and how they will be protected.
- Define document retention and deletion rules.

## 24.2 Account and access policy
- Confirm exact feature access for unverified and pending users.
- Decide whether prospective members can follow, comment or publish ordinary posts before verification.
- Define how alumni status is confirmed.

**Access by status (Recommended; to validate)**

Access is decided by verification state, not by service status.

| Status | Allowed | Blocked until verified |
|---|---|---|
| Awaiting deployment | Ask questions, comment, polls, discussions, ordinary photo posts, follow, like, save, join public communities, browse everything | Jobs, item and accommodation listings, events, creating communities, official camp/batch/state communities |
| Verified, in camp or serving | Everything | None |
| Alumni (confirmed) | Everything a verified member can do, including posting jobs and handovers. Keeps batch and camp communities | None. Posts carry an "Alumni" label |

- Label posts from users awaiting deployment as "Awaiting deployment" so readers know the author has not reached camp.
- Alumni can stay in official state and "currently serving" communities as readers and commenters, with their posts labelled "Alumni". Decide whether they may start new posts there.
- Never present alumni as currently serving.
- Rate-limit posts and follows on new accounts to deter spam.

**Alumni confirmation (To validate)**
- A user who signs up as "Completed" is shown as Unverified, not Alumni, until an admin confirms the status.
- Evidence for moving from serving to alumni: passing-out certificate, reviewed manually. Decide the exact document and retention.
- A self-declared status in the profile dropdown is never shown as a verified status.

## 24.3 Community governance
- Set the initial community-creation limit.
- Define minimum community rules.
- Define open, request-to-join and invitation-only policies.
- Set moderator eligibility and review criteria.
- Decide whether any platoon-level structure is needed; this is not currently a launch requirement.

## 24.4 Feed and visibility
- Confirm final visibility options and how they interact with community posts.
- Define the initial ranking weights and recency windows.
- Define trending thresholds and anti-manipulation controls.

## 24.5 Listings
- Define listing expiry periods.
- Define required fields for each accommodation category.
- Confirm whether listing owners can receive an in-app indication of interest without introducing messaging.
- Define external contact privacy and abuse safeguards.

## 24.5a Hiring (added in 2.0)
- Pricing after the free three open jobs (more jobs, featured jobs, paid talent search). Decide after real use.
- Whether staff can verify a CAC number automatically, or only by hand.
- Legal review of storing education and skills data, chat retention (90 days), and staff access to reported chats.
- Whether a corper may hide from named businesses, beyond blocking.
- How a hire is recorded for the "corpers hired" measure: business marks Hired, and the corper is asked to confirm.
- Whether Talentng should be linked later, and how a shared login would work.
- Whether businesses may have team members.

## 24.6 Notifications
- Finalise which events trigger push notifications.
- Define quiet-hour defaults.
- Decide whether event reminders are included in the first release.

## 24.7 Events
- Confirm whether Interested and Going are both needed at launch.
- Decide whether event location pins and external registration links are sufficient for MVP.

## 24.8 Legal, privacy and operations
- Business terms (posting rules, suspension, no fees to applicants) and an employer-facing privacy notice (added in 2.0).
- Review applicable Nigerian data protection and consumer-protection requirements.
- Prepare terms of service, privacy notice, community guidelines and marketplace safety guidance.
- Define moderation staffing, escalation coverage and response targets.
- Define incident response and account appeal procedures.

## 24.9 Gaps identified during prototype review

**Verification and identity**
- One ID per account. Detect the same ID card used on more than one account.
- Edited or fake ID photos. Manual review has limits. Define reviewer guidance and an escalation route.
- Account recovery for phone-only users who lose their number.
- Re-verification when a verified user changes batch, state or status (redeployment, passing out).

**Jobs**
- Who may post jobs. Today only verified members can. Decide whether external employers or businesses may post, and how they are vetted.
- Job listing expiry and renewal period, and how to handle roles marked filled.
- Handling of applicant data. Applications happen outside the app, so state what the platform does and does not store.
- Priority review and a "pay to apply" report reason are in the prototype. Define response targets.

**Moderators**
- Term length, review cadence and the maximum number of communities one person may moderate.
- What a moderator's removal notice tells the author, and how the appeal reaches a different reviewer.
- Moderator ID retention. Same rules as member verification evidence.

**Media**
- Video limits (length, size, format), upload moderation and storage cost. The prototype uses short sample clips only.
- Image and video review for explicit or harmful content before wide distribution.

**Platform and operations**
- Admin dashboard is required (section 18) but is not yet designed or prototyped.
- Nigerian data protection obligations for storing ID photos, including registration and breach procedure.
- Low-bandwidth behaviour: offline reading, data saver defaults, and a progressive web app option.
- Languages: whether to support Hausa, Yoruba, Igbo or Pidgin interface text.
- Accessibility review (contrast, touch targets, screen readers) before launch.
- Anti-spam thresholds for new accounts, follows and listings.
- Analytics events to instrument for the success measures in section 2.3.

# 25. Dependencies and Risks

| Risk or dependency | Potential impact | Mitigation |
|---|---|---|
| No authorised NYSC verification integration | Manual verification workload | Start with controlled document review; design an adapter for future integration |
| Fake or misleading listings | Financial harm and loss of trust | Member verification, reporting, safety prompts and priority review |
| Official-community impersonation | Confusion and misinformation | Protected naming, platform-created official spaces and clear authority labels |
| Moderator abuse or inactivity | Community quality declines | Scoped permissions, platform oversight, reporting and periodic review |
| Low activity in new communities | Empty or unhelpful experience | Seed official spaces and recommend relevant existing communities |
| Feed becomes repetitive | Reduced engagement | Ranking diversity, deduplication and user controls |
| Sensitive NYSC information exposed | Privacy and safety harm | Data minimisation, private defaults and restricted admin access |
| High media/data costs | Poor experience for users | Media optimisation, progressive loading and data-saving controls |
| Unclear alumni verification | Incorrect status labels | Define completion evidence and allow controlled review |

# 26. Acceptance Criteria for Product Readiness

The product should not be considered ready for a public launch until the following are demonstrably working:

## Identity and verification
- A user can register without already having every NYSC detail.
- A user can submit verification information.
- Administrators can review and decide submissions.
- Verification status changes feature access correctly.
- A redeployed member can update their existing account.

## Social and community
- A user can publish supported social content.
- A user can follow and unfollow another user.
- Mutual follow is correctly derived.
- Followed accounts are meaningfully prioritised in Home.
- Official communities are protected from member impersonation.
- Verified members can create member communities.
- Community feeds support the agreed social interactions.
- There is no chat functionality in the initial release.

## Listings and events
- A verified member can create a job, item or accommodation listing.
- Listings can be saved, liked and shared.
- Listings have no comments.
- Contact options open the selected external channel.
- Listing owners can update availability.
- Users can report suspicious listings.
- Event details and organiser updates work if events are included in the release.

## Discovery
- Explore can surface nationwide content.
- Search covers the agreed entity types.
- Filters narrow results appropriately.
- Restricted content does not appear in public discovery.

## Safety and administration
- Users can report relevant users and content.
- Users can block and mute.
- Reports reach an admin queue.
- Administrators can take and audit moderation actions.
- Sensitive verification evidence is not visible to community moderators.

## Lifecycle
- Service completion does not delete the account.
- Alumni status is distinguishable from active service.
- Existing posts, follows and communities remain available subject to privacy and moderation rules.

# 27. Glossary

| Term | Meaning |
|---|---|
| NYSC | National Youth Service Corps |
| Corps member / Corper | A participant serving under the NYSC programme |
| Batch | NYSC intake cohort |
| Stream | A subdivision of an NYSC batch |
| Orientation camp | The initial residential orientation programme |
| PPA | Place of Primary Assignment |
| CDS | Community Development Service |
| LGA | Local Government Area |
| Redeployment | Approved change of state of service |
| Passing out | Completion of national service |
| Alumni | A person who has completed service |
| Official community | A community created and governed by the platform |
| Member-created community | A community created by an eligible verified member |

---

## End of PRD

This document captures the current product direction and decisions from discovery. It is the baseline for the next deliverable: a screen-by-screen product specification covering layouts, states, interactions, permissions, validation, empty states and error handling.


---

## Appendix A. Decisions added after prototype review (21 November 2026)

These refine the baseline above and are recorded in detail in the technical documents in `docs/`.

1. **Two equal pillars.** The product is a social network and an opportunity marketplace (jobs, items, accommodation, events). Neither is secondary.
2. **Sign-up is frictionless.** A new member gets the app immediately after account, profile and NYSC journey. No ID is needed to enter.
3. **Verification is separate.** A member uploads a photo of the camp-issued NYSC ID card and the call-up number later. An admin reviews it by hand. The image is deleted 7 days after the decision. Moderator applications need the same ID.
4. **Access by status.** Awaiting-deployment members can ask, comment, run polls and post ordinary content. Jobs, items, accommodation, events, creating communities and official communities need verification. Alumni keep full verified access once confirmed with a passing-out certificate.
5. **Light scam protection.** Required fields, safety text, reports with priority, keyword check at publish, new-account listing limit, one-strike suspension, auto-hide at 3 reports. No business accounts at launch.
6. **No feed quota at launch.** Observe the feed mix first and add a cap only if needed.
7. **Admin roles and permissions.** Admins are a separate identity and are invited. A super admin can create roles and assign permissions. Default roles include a staff moderator focused on posts, communities, listings and reports. Admins can do everything a community moderator can, in any community, and can appoint and remove moderators.
8. **Community moderators are live at launch,** alongside admins, approved by the platform team.
9. **Responsive.** Mobile first, with tablet and desktop adaptations.
10. **Hosting is decided after the app is built.**

## Appendix B. Additions after prototype round 2 (22 November 2026)

These were decided while reviewing the prototype and are part of the product.

1. **Media is portrait first.** Single portrait photos and videos are large (3:4), landscape is 16:10, and several items form a horizontal swipe carousel.
2. **Grouped notifications.** One row per kind and target, updated when more people act (likes, reposts, comments, follows, new jobs or items in a community). Never one notification per like.
3. **Comment replies** are one level. The feed shows the most popular reply and "View N more replies".
4. **Feed controls:** muted words, "Not interested", mute notifications for one post, a bell to get alerts for someone's posts, and a "New posts" pill.
5. **Post controls:** who can reply (Everyone, People I follow, Nobody), tag up to 5 people, optional general location, drafts, and pin one post to the profile.
6. **Trust tools:** verified members can add a context note to a post and others rate it. Risky links show a warning before leaving the app.
7. **Discovery and saving:** saved searches with alerts, bookmark folders, and Trending scoped to Nigeria, My state or My camp. Profiles have underline tabs including Reposts.
8. **Community tools:** join requests, invite links, and camp schedule submissions by camp moderators for staff approval.
9. **Account:** signed-in devices list with sign-out, a "not available" page for removed content, age confirmation (18 or older) at sign-up, a simple invite link (no rewards or tracking), and an install prompt.
10. **Admin sign-in is email and password. No MFA.**
11. **Look and feel:** flat feed, dark announcement cards with a lime rule, hairline controls, frosted nav, header and sheets. The phone nav and Home header slide away on scroll down. See `docs/design/Design-System.md` section 5a.
12. **Admin console:** the theme switch lives in Settings, Appearance, open to every role.

## Appendix C. Additions after prototype round 3 (25 November 2026)

1. **Guides.** A library of reference guides grouped by service stage: Before camp, Camp, Serving and Passing out. Each guide has a title, icon, intro, ordered sections of plain-text points, an optional "Confirm before you act" note, sources with links, a last-checked date and a reading time worked out from the text. Home shows a **Guide for you** card for the member's stage. Guides are searchable and can be read without signing in.
2. **Camp guides.** One page per camp with arrival steps, camp rules and places nearby, plus an Open in Maps button. The camp's name, address and location are edited with the camp itself.
3. **Admin control.** Guides and camp guides are not fixed content. Admins with the guides permission write, edit, publish, archive and reorder guides and can create as many as needed. Every change is audited.
4. **Honesty.** Guides are general information, not official NYSC instructions. Each guide shows its sources and the date it was last checked. Members can report a guide as out of date, which opens a support ticket linked to that guide.
5. The text in the prototype guides is sample content. Real guides are written in the admin console before launch.
