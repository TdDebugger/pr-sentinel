import * as core from "@actions/core";
import * as github from "@actions/github";
import { analyzeDiff } from "./analyzer";

async function run(): Promise<void> {
    try {
        const token = process.env.GITHUB_TOKEN;
        if (!token) {
            core.setFailed("GITHUB_TOKEN is required.");
            return;
        }

        const context = github.context;
        if (!context.payload.pull_request) {
            core.info("Not a pull request event. Skipping review.");
            return;
        }

        const octokit = github.getOctokit(token);
        const { owner, repo } = context.repo;
        const pull_number = context.payload.pull_request.number;

        const { data: files } = await octokit.rest.pulls.listFiles({
            owner,
            repo,
            pull_number,
        });

        const diffText = files
            .filter((file) => Boolean(file.patch))
            .map((file) => `File: ${file.filename}\n${file.patch}`)
            .join("\n\n");

        if (!diffText.trim()) {
            core.info("No text diffs found to review.");
            return;
        }

        const review = await analyzeDiff(diffText);

        await octokit.rest.issues.createComment({
            owner,
            repo,
            issue_number: pull_number,
            body: `## PR-Sentinel Automated Review\n\n${review}`,
        });

        core.info(`Posted AI code review on PR #${pull_number}`);
    } catch (error) {
        if (error instanceof Error) {
            core.setFailed(error.message);
        } else {
            core.setFailed("Unexpected error running PR-Sentinel.");
        }
    }
}

run();