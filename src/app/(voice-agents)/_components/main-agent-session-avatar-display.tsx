'use client';

import { useEffect, useState } from 'react';
import { useAgent } from '@livekit/components-react';
import { useTheme } from 'next-themes';

import { AgentAudioVisualizerAura } from '@/components/agents-ui/agent-audio-visualizer-aura';
import { AgentAudioVisualizerBar } from '@/components/agents-ui/agent-audio-visualizer-bar';
import { ExaminerAvatar } from './main-agent-session-iki-avatar-configs';

type Avatar = 'stella' | 'kuro' | 'bars' | 'aura';

export function MainAgentSessionAvatarDisplay() {
    const { state, microphoneTrack: audioTrack } = useAgent();
    const { resolvedTheme } = useTheme();
    const [avatar, setAvatar] = useState<Avatar>('kuro');

    useEffect(() => {
        const saved = localStorage.getItem('avatar');
        // if (saved === 'stella' || saved === 'kuro' || saved === 'bars' || saved === 'aura') { setAvatar(saved); }
    }, []);

    const props = { state, audioTrack };

    if (avatar === 'stella') { return <ExaminerAvatar key={avatar} {...props} />; }

    if (avatar === 'kuro') { return <ExaminerAvatar key={avatar} {...props} />; }

    if (avatar === 'bars') { return <AgentAudioVisualizerBar {...props} className="text-primary" size="lg" />; }

    return (
        <AgentAudioVisualizerAura
            {...props}
            color={state === 'listening' ? '#2563EB' : '#F8FAFC'} // we use it so user can visually tell its thier turn to speak
            colorShift={0.04}
            size="xl"
            themeMode={resolvedTheme === 'dark' ? 'dark' : 'light'}
        />
    );
}