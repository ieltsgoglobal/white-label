'use client';

import { useState } from 'react';
import VoiceAgentsBillingPopup from '../../_components/voice-agents-billing-popup';
import VoiceAgentCard from './uiverse-voice-agents-choose-agent-card';

const agents = [
    {
        title: 'Part 1\nIntroduction and Interview',
        description: 'Answer questions about yourself and familiar topics.',
        href: '/agent?agentType=ielts-speaking-partner-task1',
    },
    {
        title: 'Part 2\nIndividual Long Turn',
        description: 'Prepare for one minute, then speak for up to two minutes on a cue card topic.',
        href: '/agent?agentType=ielts-speaking-partner-task2',
    },
    {
        title: 'Part 3\nDiscussion',
        description: 'Discuss broader questions related to the Part 2 topic.',
        href: '/agent?agentType=ielts-speaking-partner-task3',
    },
];

type VoiceAgentsChooserProps = {
    secondsRemaining: number | null;
    showPricingPopup: boolean;
};

export default function VoiceAgentsChooser({ secondsRemaining, showPricingPopup }: VoiceAgentsChooserProps) {

    const needsMinutes = secondsRemaining !== null && secondsRemaining < 10;
    const [billingOpen, setBillingOpen] = useState(showPricingPopup && needsMinutes);

    return (
        <div className="grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {agents.map(({ title, description, href }) => (
                <VoiceAgentCard
                    key={href}
                    title={title}
                    description={description}
                    href={needsMinutes ? undefined : href}
                    onClick={needsMinutes ? () => setBillingOpen(true) : undefined}
                />
            ))}

            <VoiceAgentsBillingPopup open={billingOpen} onOpenChange={setBillingOpen} />
        </div>
    );
}