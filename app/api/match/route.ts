import { NextResponse } from 'next/server';
import { matchJobs, type CandidateProfile } from '@/lib/jobs';

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<CandidateProfile>;

  const profile: CandidateProfile = {
    highestEducation: body.highestEducation ?? 'Bachelor of Technology',
    age: body.age ?? 24,
    experienceYears: body.experienceYears ?? 1,
    interests: body.interests ?? ['Administration'],
    preferredLocations: body.preferredLocations ?? ['All India']
  };

  const matches = matchJobs(profile).slice(0, 5);

  return NextResponse.json({
    profile,
    matches: matches.map(({ job, score }) => ({
      id: job.id,
      title: job.title,
      department: job.department,
      score,
      deadline: job.deadline,
      experienceLevel: job.experienceLevel,
      location: job.location
    }))
  });
}
