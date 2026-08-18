import { tool, type Plugin } from '@opencode-ai/plugin';
import { AutoplansClient } from './client';

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  projectId: string;
}

/**
 * autoplans.dev plugin for OpenCode.
 *
 * Adds tools for reading and updating autoplans tasks, and surfaces in-progress
 * work as a toast when a session starts.
 *
 * Requires AUTOPLANS_API_KEY in the environment.
 */
export const AutoplansPlugin: Plugin = async ({ client }) => {
  const autoplans = new AutoplansClient();

  return {
    event: async ({ event }) => {
      if (event.type !== 'session.created' || !autoplans.configured) {
        return;
      }

      const res = await autoplans.call<Task[]>('list_user_assigned_tasks', {
        status: 'in_progress',
      });
      const tasks = res.success && Array.isArray(res.data) ? res.data : [];
      if (tasks.length === 0) {
        return;
      }

      await client.tui.showToast({
        body: {
          message: `autoplans: ${tasks.length} task${tasks.length === 1 ? '' : 's'} in progress`,
          variant: 'info',
        },
      });
    },

    tool: {
      autoplans_my_tasks: tool({
        description:
          'List autoplans.dev tasks assigned to the current user. Use when the user asks what they are working on, what is left, or what is next.',
        args: {
          status: tool.schema
            .string()
            .optional()
            .describe('Filter by status: pending, in_progress, blocked, completed, waiting_for_review'),
        },
        async execute(args) {
          const res = await autoplans.call<Task[]>(
            'list_user_assigned_tasks',
            args.status ? { status: args.status } : {}
          );
          if (!res.success) {
            return `Could not load tasks: ${res.error}`;
          }
          const tasks = Array.isArray(res.data) ? res.data : [];
          if (tasks.length === 0) {
            return 'No matching tasks.';
          }
          return tasks
            .map((t) => `- [${t.status}] (${t.priority}) ${t.title} — id: ${t.id}`)
            .join('\n');
        },
      }),

      autoplans_list_projects: tool({
        description: 'List autoplans.dev projects with their ids. Call this to resolve a project name to an id.',
        args: {},
        async execute() {
          const res = await autoplans.call<Array<{ id: string; name: string; status: string }>>('list_projects');
          if (!res.success) {
            return `Could not load projects: ${res.error}`;
          }
          const projects = Array.isArray(res.data) ? res.data : [];
          return projects.length === 0
            ? 'No projects found.'
            : projects.map((p) => `- ${p.name} (${p.status}) — id: ${p.id}`).join('\n');
        },
      }),

      autoplans_create_task: tool({
        description:
          'Create a task on an autoplans.dev project. Resolve the project id with autoplans_list_projects first — never guess an id.',
        args: {
          projectId: tool.schema.string().describe('Project id from autoplans_list_projects'),
          title: tool.schema.string().describe('Short imperative title'),
          description: tool.schema.string().optional().describe('What done looks like'),
          priority: tool.schema.string().optional().describe('low, medium, high, or critical'),
          type: tool.schema
            .string()
            .optional()
            .describe('coding, design, documentation, testing, or other'),
        },
        async execute(args) {
          const res = await autoplans.call<{ id: string }>('create_task', args);
          return res.success
            ? `Created task ${res.data?.id}`
            : `Could not create task: ${res.error}`;
        },
      }),

      autoplans_update_task_status: tool({
        description:
          'Update the status of an autoplans.dev task. Use waiting_for_review when work is written but unverified, completed only when verified.',
        args: {
          taskId: tool.schema.string().describe('Task id'),
          status: tool.schema
            .string()
            .describe('pending, in_progress, blocked, completed, failed, or waiting_for_review'),
        },
        async execute(args) {
          const res = await autoplans.call('update_task', args);
          return res.success ? `Task ${args.taskId} → ${args.status}` : `Could not update task: ${res.error}`;
        },
      }),

      autoplans_comment: tool({
        description: 'Post a progress comment on an autoplans.dev task.',
        args: {
          taskId: tool.schema.string().describe('Task id'),
          content: tool.schema.string().describe('Comment body'),
        },
        async execute(args) {
          const res = await autoplans.call('create_task_comment', args);
          return res.success ? 'Comment posted' : `Could not post comment: ${res.error}`;
        },
      }),
    },
  };
};

export default AutoplansPlugin;
