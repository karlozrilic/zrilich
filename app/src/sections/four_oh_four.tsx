'use client'
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { useWebHaptics } from 'web-haptics/react';
import { Button } from '@/app/src/components/ui/button';
import { RootState } from '@/app/src/store/store';
import { ownProjects } from '@/app/src/store/slices/projectsSlice';
import { DEFAULT_IMAGE, fallbackToDefault } from '@/helpers/images';

// by project title. `pose` is what the 404 does, see not_found.css
const jokes: Record<string, { pose: string, title: string, text: string }> = {
    'banana': {
        pose: 'slip',
        title: 'This page slipped',
        text: "Someone left a banana lying around. The page you're looking for isn't here.",
    },
    'imposter': {
        pose: 'hide',
        title: 'This page is an imposter',
        text: "It looked like a real link, but there's no page behind it.",
    },
    'truth or drink': {
        pose: 'drunk',
        title: 'Truth or drink?',
        text: "Truth: this page doesn't exist. Drink: you, for believing the link.",
    },
};

// for new projects that don't have a joke yet
const plain = { pose: 'none', title: 'Nothing here', text: "The page you're looking for doesn't exist. These ones do." };

export default function FourOhFour() {
    const { trigger } = useWebHaptics();
    const projects = ownProjects(useSelector((state: RootState) => state.projects.data));
    // picked in the browser, the built page is the same for everyone. hidden until then so the app doesn't swap
    const [active, setActive] = useState<number | null>(null);
    // starts as a normal 404, so you see it fall
    const [started, setStarted] = useState(false);

    useEffect(() => {
        setActive(Math.floor(Math.random() * projects.length));
        const timer = setTimeout(() => setStarted(true), 700);
        return () => clearTimeout(timer);
        // only the first app is random, so this runs once
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const project: Project | undefined = projects[active ?? 0];
    const hidden = active === null ? 'invisible' : '';
    const joke = jokes[project?.title.trim().toLowerCase() ?? ''] ?? plain;

    return (
        <main id='hero' className='flex min-h-svh flex-col md:justify-center overflow-hidden pt-[68px]'>
            <div className='container mx-auto px-6 py-12 md:py-16'>
                <div className='four-oh-four font-display' data-pose={started ? joke.pose : 'none'}>
                    <span className='digit digit-left' aria-hidden='true'>4</span>
                    {project ?
                        <button
                            type='button'
                            className={`zero group ${hidden}`}
                            aria-label={`${project.title}, show the next app`}
                            onClick={() => {
                                trigger('success');
                                setStarted(true);
                                setActive(((active ?? 0) + 1) % projects.length);
                            }}
                        >
                            <span key={active} className='zero-icon'>
                                <Image
                                    src={project.image || DEFAULT_IMAGE}
                                    alt=''
                                    width={240}
                                    height={240}
                                    loading='eager'
                                    onError={fallbackToDefault}
                                    className='size-full object-contain'
                                />
                            </span>
                        </button>
                    :
                        <span className='digit' aria-hidden='true'>0</span>
                    }
                    <span className='digit digit-right' aria-hidden='true'>4</span>
                    {projects.length > 1 &&
                        <span className='tap-me font-hand' aria-hidden='true'>
                            <svg viewBox='0 0 60 40' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
                                <path d='M52 36 C 40 34, 20 26, 10 8' />
                                <path d='M8 19 L 9 7 L 20 11' />
                            </svg>
                            tap it
                        </span>
                    }
                </div>

                <div className={`mt-14 md:mt-16 ${hidden}`} aria-live='polite'>
                    <h1 className='font-display text-5xl md:text-7xl font-semibold tracking-tight leading-none text-balance'>
                        {joke.title}{!joke.title.endsWith('?') && <span className='text-brand'>.</span>}
                    </h1>
                    <p className='mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed'>{joke.text}</p>
                </div>

                <div className='mt-8 flex flex-wrap items-center gap-x-6 gap-y-3'>
                    <Button asChild size='lg' className='bg-brand text-black font-semibold hover:bg-brand/90'>
                        <Link href='/'>Back to home</Link>
                    </Button>
                    {project?.link && active !== null &&
                        <a
                            href={project.link}
                            target={/^https?:\/\//.test(project.link) ? '_blank' : '_self'}
                            className='font-medium underline underline-offset-4 decoration-muted-foreground/50 hover:decoration-foreground'
                        >
                            Open {project.title} instead
                        </a>
                    }
                </div>
            </div>
        </main>
    );
}
