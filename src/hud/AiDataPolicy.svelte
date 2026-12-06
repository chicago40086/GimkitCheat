<script lang="ts">
    import { showAiDataPolicy } from "../stores";
    import { aiModelGroups } from "./aiModelCatalog";

    function close() {
        showAiDataPolicy.set(false);
    }

    function onKeydown(event: KeyboardEvent) {
        if($showAiDataPolicy && event.key === "Escape") close();
    }
</script>

<svelte:window on:keydown={onKeydown} />

{#if $showAiDataPolicy}
    <div class="overlay" on:click={close}>
        <div class="panel" role="dialog" aria-modal="true" aria-labelledby="gc-ai-data-title" on:click|stopPropagation>
            <div class="panelHeader">
                <h2 id="gc-ai-data-title">AI Data Deletion and Reset Clause</h2>
                <button class="close" aria-label="Close" on:click={close}>×</button>
            </div>
            <div class="panelBody">
                <p>
                    By selecting “Delete Everything,” the user requests the permanent deletion of all
                    accessible conversations, uploaded files, generated content, saved preferences,
                    personalization data, account associations, model memory, and identifying links held by
                    this application or shared with connected AI providers, including Google AI services,
                    GPT-based services, and other supported models.
                </p>
                <p>
                    After completion, connected models should treat the user as new and should not use
                    previously deleted information to identify or personalize responses.
                </p>
                <p>
                    This action cannot reverse previously consumed tokens, credits, charges, completed
                    processing, legally required retention, or information retained independently by
                    third-party providers. Deletion applies only where technically and legally supported.
                </p>

                <h3>Models covered</h3>
                <p>
                    This deletion and reset applies to all artificial-intelligence systems and model
                    families used by or connected to this service, including:
                </p>

                {#each aiModelGroups as group}
                    <section>
                        <h4>{group.name}</h4>
                        <p class="groupDescription">{group.description}</p>
                        {#if group.providers.length > 0}
                            <ul>
                                {#each group.providers as provider}
                                    <li>
                                        <a href={provider.url} target="_blank" rel="noopener noreferrer">{provider.name}</a>
                                        <span class="models">{provider.models.join(" · ")}</span>
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </section>
                {/each}

                <p class="footnote">
                    Major public model catalogs include these families, but model names and availability
                    change regularly.
                </p>
            </div>
        </div>
    </div>
{/if}

<style>
    .overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        box-sizing: border-box;
        background-color: rgba(0, 0, 0, 0.65);
        pointer-events: all;
    }

    .panel {
        display: flex;
        flex-direction: column;
        width: min(760px, 100%);
        max-height: 100%;
        border-radius: 6px;
        overflow: hidden;
        background-color: var(--menuBackgroundColor);
        outline: 3px solid var(--menuOutlineColor);
        color: var(--textColor);
        font-size: 14px;
        line-height: 1.5;
        user-select: text;
    }

    .panelHeader {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 6px 12px;
        background-color: var(--menuHeaderBackgroundColor);
        color: var(--menuHeaderTextColor);
    }

    .panelHeader h2 {
        margin: 0;
        font-size: 15px;
        font-weight: 600;
    }

    .close {
        background-color: transparent;
        border: none;
        color: inherit;
        font-size: 20px;
        line-height: 1;
        padding: 0 4px;
        cursor: pointer;
    }

    .panelBody {
        padding: 2px 16px 16px;
        overflow-y: auto;
    }

    .panelBody p {
        margin: 10px 0;
    }

    h3 {
        margin: 20px 0 6px;
        font-size: 15px;
        font-weight: 600;
    }

    h4 {
        margin: 16px 0 2px;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        opacity: 0.85;
    }

    .groupDescription {
        margin: 2px 0 6px;
        font-size: 13px;
        opacity: 0.85;
    }

    ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        gap: 4px;
    }

    li {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        gap: 4px 8px;
    }

    a {
        color: var(--textColor);
        text-decoration: underline;
    }

    .models {
        font-size: 13px;
        opacity: 0.85;
    }

    .footnote {
        margin-top: 18px;
        font-size: 13px;
        font-style: italic;
        opacity: 0.85;
    }
</style>
