<script setup lang="ts">
import { roadmap } from "~/data/roadmap";
import {
  resourceSections,
  projectTemplates,
  interviewBank,
  jobChecklist,
  salaryOutlook
} from "~/data/extras";
import type { RoadmapPhase } from "~/types/roadmap";
import type { JobChecklistGroup, InterviewSection, ProjectTemplate, ResourceItem } from "~/types/content";

const { progress, notes, resetAll } = useProgress();
const { userResources, addResource, removeResource } = useResources();

const query = ref("");
const selectedPhase = ref("all");
const showNotes = ref(true);
const pace = ref("standard");

const paceOptions = [
  { label: "快节奏 12 周", value: "fast", hint: "每周 12-18 小时" },
  { label: "标准 16 周", value: "standard", hint: "每周 8-12 小时" },
  { label: "稳健 24 周", value: "steady", hint: "每周 5-8 小时" }
];

const menuItems = [
  { label: "总览", href: "#overview" },
  { label: "筛选", href: "#filters" },
  { label: "路线", href: "#roadmap" },
  { label: "薪资", href: "#salary" },
  { label: "资源", href: "#resources" },
  { label: "项目模板", href: "#projects" },
  { label: "面试题库", href: "#interview" },
  { label: "求职清单", href: "#jobs" },
  { label: "里程碑", href: "#milestones" }
];

const phaseOptions = computed(() => [
  { label: "全部阶段", value: "all" },
  ...roadmap.phases.map((phase) => ({ label: phase.title, value: phase.id }))
]);

const normalizedQuery = computed(() => query.value.trim().toLowerCase());

const filteredPhases = computed<RoadmapPhase[]>(() => {
  const base =
    selectedPhase.value === "all"
      ? roadmap.phases
      : roadmap.phases.filter((phase) => phase.id === selectedPhase.value);

  if (!normalizedQuery.value) return base;

  return base
    .map((phase) => ({
      ...phase,
      tasks: phase.tasks.filter((task) => {
        const haystack = `${task.title} ${task.detail ?? ""}`.toLowerCase();
        return haystack.includes(normalizedQuery.value);
      })
    }))
    .filter((phase) => phase.tasks.length > 0);
});

const allTasks = computed(() => roadmap.phases.flatMap((phase) => phase.tasks));

const completedCount = computed(() =>
  allTasks.value.filter((task) => progress.value[task.id]).length
);

const totalCount = computed(() => allTasks.value.length);

const completionPercent = computed(() =>
  totalCount.value === 0
    ? 0
    : Math.round((completedCount.value / totalCount.value) * 100)
);

const jobKey = (groupId: string, index: number) => `job-${groupId}-${index}`;
const interviewKey = (sectionId: string, index: number) => `int-${sectionId}-${index}`;
const projectDeliverableKey = (projectId: string, index: number) =>
  `proj-${projectId}-deliverable-${index}`;
const projectTaskKey = (projectId: string, index: number) =>
  `proj-${projectId}-task-${index}`;
const resourceNoteKey = (sectionId: string) => `res-note-${sectionId}`;

const jobTotalCount = computed(() =>
  jobChecklist.reduce((sum, group) => sum + group.items.length, 0)
);

const jobCompletedCount = computed(() =>
  jobChecklist.reduce(
    (sum, group) =>
      sum + group.items.filter((_, index) => progress.value[jobKey(group.id, index)]).length,
    0
  )
);

const interviewTotalCount = computed(() =>
  interviewBank.reduce((sum, section) => sum + section.questions.length, 0)
);

const interviewCompletedCount = computed(() =>
  interviewBank.reduce(
    (sum, section) =>
      sum +
        section.questions.filter((_, index) => progress.value[interviewKey(section.id, index)])
          .length,
    0
  )
);

const projectTotalCount = computed(() =>
  projectTemplates.reduce(
    (sum, project) => sum + project.deliverables.length + (project.tasks?.length ?? 0),
    0
  )
);

const projectCompletedCount = computed(() =>
  projectTemplates.reduce((sum, project) => {
    const deliverablesDone = project.deliverables.filter(
      (_, index) => progress.value[projectDeliverableKey(project.id, index)]
    ).length;
    const tasksDone = (project.tasks ?? []).filter(
      (_, index) => progress.value[projectTaskKey(project.id, index)]
    ).length;
    return sum + deliverablesDone + tasksDone;
  }, 0)
);

const overallTotalCount = computed(
  () => totalCount.value + jobTotalCount.value + interviewTotalCount.value + projectTotalCount.value
);

const overallCompletedCount = computed(
  () =>
    completedCount.value +
    jobCompletedCount.value +
    interviewCompletedCount.value +
    projectCompletedCount.value
);

const overallCompletionPercent = computed(() =>
  overallTotalCount.value === 0
    ? 0
    : Math.round((overallCompletedCount.value / overallTotalCount.value) * 100)
);

const getPhaseStats = (phase: RoadmapPhase) => {
  const total = phase.tasks.length;
  const done = phase.tasks.filter((task) => progress.value[task.id]).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
};

const getJobStats = (group: JobChecklistGroup) => {
  const total = group.items.length;
  const done = group.items.filter((_, index) => progress.value[jobKey(group.id, index)]).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
};

const getInterviewStats = (section: InterviewSection) => {
  const total = section.questions.length;
  const done = section.questions.filter((_, index) => progress.value[interviewKey(section.id, index)])
    .length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
};

const getProjectStats = (project: ProjectTemplate) => {
  const total = project.deliverables.length + (project.tasks?.length ?? 0);
  const done =
    project.deliverables.filter(
      (_, index) => progress.value[projectDeliverableKey(project.id, index)]
    ).length +
    (project.tasks ?? []).filter((_, index) => progress.value[projectTaskKey(project.id, index)])
      .length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, percent };
};

const paceHint = computed(() => {
  const entry = paceOptions.find((option) => option.value === pace.value);
  return entry?.hint ?? "";
});

const salaryTarget = computed(() => {
  const pct = overallCompletionPercent.value;
  const targets = salaryOutlook.targets;

  if (pct < 40) return targets[0];
  if (pct < 75) return targets[1] ?? targets[0];
  return targets[2] ?? targets[1] ?? targets[0];
});

const resourceForms = reactive<Record<string, ResourceItem>>({});

const ensureResourceForm = (sectionId: string) => {
  if (resourceForms[sectionId]) return;
  resourceForms[sectionId] = {
    id: "",
    title: "",
    url: "",
    summary: "",
    tags: []
  };
};

resourceSections.forEach((section) => ensureResourceForm(section.id));

const getResourceItems = (sectionId: string) => {
  const baseItems = resourceSections.find((section) => section.id === sectionId)?.items ?? [];
  const extraItems = userResources.value[sectionId] ?? [];
  return { baseItems, extraItems };
};

const submitResource = (sectionId: string) => {
  ensureResourceForm(sectionId);
  const form = resourceForms[sectionId];
  const title = form.title.trim();
  const url = form.url.trim();

  if (!title || !url) return;

  addResource(sectionId, {
    title,
    url,
    summary: form.summary.trim(),
    tags: form.tags
  });

  resourceForms[sectionId] = {
    id: "",
    title: "",
    url: "",
    summary: "",
    tags: []
  };
};

const updateTags = (sectionId: string, value: string) => {
  ensureResourceForm(sectionId);
  resourceForms[sectionId].tags = value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
};
</script>

<template>
  <UContainer class="page">
    <nav class="top-nav">
      <div class="menu">
        <a v-for="item in menuItems" :key="item.href" :href="item.href">{{ item.label }}</a>
      </div>
    </nav>

    <section id="overview" class="hero">
      <div>
        <div class="badge-row">
          <UBadge color="orange" variant="solid">以太坊方向</UBadge>
          <UBadge color="cyan" variant="subtle">3-6 个月冲刺</UBadge>
          <UBadge color="gray" variant="subtle">可编辑路线</UBadge>
        </div>
        <h1>{{ roadmap.meta.title }}</h1>
        <p>{{ roadmap.meta.subtitle }}</p>
        <p style="margin-top: 12px">{{ roadmap.meta.target }}</p>
      </div>
      <div class="hero-card">
        <p class="tag">全站进度</p>
        <h2 style="margin: 10px 0 6px">{{ overallCompletionPercent }}% 完成</h2>
        <UProgress :value="overallCompletionPercent" size="lg" color="orange" />
        <div class="actions-row" style="margin-top: 16px">
          <UBadge color="orange" variant="subtle">
            路线 {{ completedCount }}/{{ totalCount }}
          </UBadge>
          <UBadge color="cyan" variant="subtle">
            项目 {{ projectCompletedCount }}/{{ projectTotalCount }}
          </UBadge>
          <UBadge color="gray" variant="subtle">
            面试 {{ interviewCompletedCount }}/{{ interviewTotalCount }}
          </UBadge>
          <UBadge color="gray" variant="subtle">
            求职 {{ jobCompletedCount }}/{{ jobTotalCount }}
          </UBadge>
        </div>
        <div class="summary-grid" style="margin-top: 18px">
          <div class="summary-card">
            <h3>目标周期</h3>
            <p>{{ roadmap.meta.duration }}</p>
          </div>
          <div class="summary-card">
            <h3>节奏建议</h3>
            <p>{{ paceHint }}</p>
          </div>
          <div class="summary-card">
            <h3>路线完成度</h3>
            <p>{{ completionPercent }}%</p>
          </div>
          <div class="summary-card">
            <h3>全部条目</h3>
            <p>{{ overallTotalCount }} 项</p>
          </div>
        </div>
        <div class="actions-row" style="margin-top: 18px">
          <UButton color="orange" variant="solid" size="sm" @click="resetAll">
            重置进度
          </UButton>
          <UBadge color="gray" variant="subtle">进度自动保存在本地</UBadge>
        </div>
      </div>
    </section>

    <section id="filters" class="section">
      <h2 class="section-title">节奏与筛选</h2>
      <div class="controls">
        <UCard>
          <p class="tag">计划节奏</p>
          <USelect v-model="pace" :options="paceOptions" option-attribute="label" />
          <p style="margin: 10px 0 0; color: var(--muted)">{{ paceHint }}</p>
        </UCard>
        <UCard>
          <p class="tag">阶段筛选</p>
          <USelect v-model="selectedPhase" :options="phaseOptions" option-attribute="label" />
          <p style="margin: 10px 0 0; color: var(--muted)">只看当前阶段的任务</p>
        </UCard>
        <UCard>
          <p class="tag">关键词搜索</p>
          <UInput v-model="query" placeholder="搜索 Solidity、NFT、Rollup…" />
          <p style="margin: 10px 0 0; color: var(--muted)">支持标题与描述</p>
        </UCard>
        <UCard>
          <p class="tag">补充内容</p>
          <div class="actions-row" style="margin-top: 8px">
            <USwitch v-model="showNotes" />
            <span style="color: var(--muted)">显示编辑区</span>
          </div>
          <p style="margin: 10px 0 0; color: var(--muted)">可以添加资料链接或笔记</p>
        </UCard>
      </div>
    </section>

    <section id="roadmap" class="section">
      <h2 class="section-title">学习路线</h2>
      <div class="task-grid">
        <div v-for="phase in filteredPhases" :key="phase.id" class="phase-card">
          <div class="phase-header">
            <div>
              <h3 class="phase-title">{{ phase.title }}</h3>
              <p class="phase-meta">{{ phase.duration }} · {{ phase.goal }}</p>
            </div>
            <div class="phase-progress">
              <UBadge color="orange" variant="subtle">
                {{ getPhaseStats(phase).done }}/{{ getPhaseStats(phase).total }}
              </UBadge>
              <UProgress :value="getPhaseStats(phase).percent" color="orange" />
            </div>
          </div>

          <div v-if="phase.valueTips?.length" class="value-tips">
            <p class="tag">就业价值</p>
            <ul class="timeline compact">
              <li v-for="tip in phase.valueTips" :key="tip">{{ tip }}</li>
            </ul>
          </div>

          <div class="task-grid">
            <div v-for="task in phase.tasks" :key="task.id" class="task-card">
              <div class="task-head">
                <UCheckbox v-model="progress[task.id]" />
                <div>
                  <p class="task-title">{{ task.title }}</p>
                  <p v-if="task.detail" class="task-detail">{{ task.detail }}</p>
                </div>
              </div>
              <div v-if="showNotes" class="task-notes">
                <label>补充内容 / 链接</label>
                <UTextarea
                  v-model="notes[task.id]"
                  :rows="5"
                  class="note-area"
                  placeholder="写下你找到的课程、博客、文档链接，或自己的学习笔记。"
                />
              </div>
            </div>
          </div>
        </div>
        <UCard v-if="filteredPhases.length === 0">
          <p>没有匹配的任务，试试换个关键词或阶段。</p>
        </UCard>
      </div>
    </section>

    <section id="salary" class="section">
      <div class="section-head">
        <h2 class="section-title">薪资预期</h2>
        <p>更新：{{ salaryOutlook.updated }} · 单位：{{ salaryOutlook.currency }}</p>
      </div>
      <div class="task-grid">
        <div class="phase-card">
          <p class="tag">你的进度 → 目标区间</p>
          <h3 style="margin: 10px 0 6px">{{ salaryTarget.title }}</h3>
          <UProgress :value="overallCompletionPercent" size="lg" color="orange" />
          <div class="actions-row" style="margin-top: 12px">
            <UBadge color="orange" variant="subtle">完成度 {{ overallCompletionPercent }}%</UBadge>
            <UBadge color="cyan" variant="subtle">目标区间 {{ salaryTarget.range }}</UBadge>
          </div>
          <p style="margin-top: 8px; color: var(--muted)">{{ salaryTarget.note }}</p>
        </div>
        <div class="phase-card">
          <p class="tag">角色参考区间</p>
          <div class="salary-table">
            <div class="salary-row header">
              <span>岗位</span>
              <span>平均</span>
              <span>最低</span>
              <span>最高</span>
            </div>
            <div v-for="role in salaryOutlook.roleRanges" :key="role.id" class="salary-row">
              <span>{{ role.role }}</span>
              <span>{{ role.avg }}</span>
              <span>{{ role.min }}</span>
              <span>{{ role.max }}</span>
            </div>
          </div>
        </div>

        <div class="phase-card">
          <p class="tag">阶段目标</p>
          <div class="summary-grid" style="margin-top: 12px">
            <div v-for="target in salaryOutlook.targets" :key="target.id" class="summary-card">
              <h3>{{ target.title }}</h3>
              <p style="font-size: 1.1rem; font-weight: 600; color: var(--ink)">
                {{ target.range }}
              </p>
              <p style="margin-top: 6px">{{ target.note }}</p>
            </div>
          </div>
        </div>

        <div class="phase-card">
          <p class="tag">远程参考</p>
          <ul class="timeline" style="margin-top: 12px">
            <li v-for="signal in salaryOutlook.remoteSignals" :key="signal.id">
              <strong>{{ signal.title }}</strong> · {{ signal.detail }}
            </li>
          </ul>
          <div class="tag-row" style="margin-top: 12px">
            <span v-for="source in salaryOutlook.sources" :key="source" class="pill">
              {{ source }}
            </span>
          </div>
        </div>
      </div>
      <div class="phase-card" style="margin-top: 16px">
        <p class="tag">说明</p>
        <ul class="timeline" style="margin-top: 12px">
          <li v-for="note in salaryOutlook.notes" :key="note">{{ note }}</li>
        </ul>
      </div>
    </section>

    <section id="resources" class="section">
      <div class="section-head">
        <h2 class="section-title">资源推荐版</h2>
        <p>你可以新增/删除资源，形成自己的学习笔记库。</p>
      </div>
      <div class="resource-grid">
        <div v-for="section in resourceSections" :key="section.id" class="phase-card">
          <div class="phase-header">
            <div>
              <h3 class="phase-title">{{ section.title }}</h3>
              <p class="phase-meta">{{ section.description }}</p>
            </div>
          </div>

          <div class="resource-list">
            <div
              v-for="item in getResourceItems(section.id).baseItems"
              :key="item.id"
              class="resource-item"
            >
              <a class="resource-link" :href="item.url" target="_blank" rel="noopener">
                {{ item.title }}
              </a>
              <p style="margin: 6px 0 0; color: var(--muted)">{{ item.summary }}</p>
              <div class="tag-row">
                <span v-for="tag in item.tags" :key="tag" class="pill">{{ tag }}</span>
              </div>
            </div>

            <div
              v-for="item in getResourceItems(section.id).extraItems"
              :key="item.id"
              class="resource-item"
            >
              <div class="resource-head">
                <a class="resource-link" :href="item.url" target="_blank" rel="noopener">
                  {{ item.title }}
                </a>
                <UButton
                  color="gray"
                  variant="ghost"
                  size="2xs"
                  @click="removeResource(section.id, item.id)"
                >
                  删除
                </UButton>
              </div>
              <p style="margin: 6px 0 0; color: var(--muted)">{{ item.summary }}</p>
              <div class="tag-row">
                <span v-for="tag in item.tags" :key="tag" class="pill">{{ tag }}</span>
              </div>
            </div>
          </div>

          <div class="resource-form" style="margin-top: 16px">
            <div class="task-grid">
              <div class="task-card">
                <p class="task-title">新增资源</p>
                <div class="task-grid" style="margin-top: 12px">
                  <UInput
                    v-model="resourceForms[section.id].title"
                    placeholder="资源标题，例如：Solidity 进阶教程"
                    @focus="ensureResourceForm(section.id)"
                  />
                  <UInput
                    v-model="resourceForms[section.id].url"
                    placeholder="资源链接，例如：https://..."
                    @focus="ensureResourceForm(section.id)"
                  />
                  <UInput
                    v-model="resourceForms[section.id].summary"
                    placeholder="一句话说明资源内容"
                    @focus="ensureResourceForm(section.id)"
                  />
                  <UInput
                    :value="resourceForms[section.id].tags.join(', ')"
                    placeholder="标签（逗号分隔）"
                    @focus="ensureResourceForm(section.id)"
                    @input="updateTags(section.id, $event.target.value)"
                  />
                  <div class="actions-row">
                    <UButton
                      color="orange"
                      variant="solid"
                      size="sm"
                      @click="submitResource(section.id)"
                    >
                      添加资源
                    </UButton>
                    <span style="color: var(--muted)">至少填写标题和链接</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="showNotes" class="task-notes" style="margin-top: 16px">
            <label>补充资源</label>
            <UTextarea
              v-model="notes[resourceNoteKey(section.id)]"
              :rows="5"
              class="note-area"
              placeholder="把你想补充的课程、博客、书籍链接放在这里。"
            />
          </div>
        </div>
      </div>
    </section>

    <section id="projects" class="section">
      <div class="section-head">
        <h2 class="section-title">项目模板</h2>
        <p>每个项目都可勾选交付物，形成作品集。</p>
      </div>
      <div class="task-grid">
        <div v-for="project in projectTemplates" :key="project.id" class="phase-card">
          <div class="phase-header">
            <div>
              <p class="tag">{{ project.level }}</p>
              <h3 class="phase-title" style="margin-top: 6px">{{ project.title }}</h3>
              <p class="phase-meta">{{ project.goal }}</p>
              <div class="stack-tags">
                <span v-for="stack in project.stack" :key="stack" class="pill">{{ stack }}</span>
              </div>
            </div>
            <div class="phase-progress">
              <UBadge color="orange" variant="subtle">
                {{ getProjectStats(project).done }}/{{ getProjectStats(project).total }}
              </UBadge>
              <UProgress :value="getProjectStats(project).percent" color="orange" />
            </div>
          </div>

          <div class="task-grid">
            <div class="task-card">
              <p class="task-title">关键功能</p>
              <ul class="timeline">
                <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
              </ul>
            </div>
            <div v-if="project.tasks?.length" class="task-card">
              <p class="task-title">拆分任务清单</p>
              <div class="checklist" style="margin-top: 8px">
                <div
                  v-for="(task, index) in project.tasks"
                  :key="task"
                  class="check-item"
                >
                  <UCheckbox v-model="progress[projectTaskKey(project.id, index)]" />
                  <p>{{ task }}</p>
                </div>
              </div>
            </div>
            <div class="task-card">
              <p class="task-title">交付物清单</p>
              <div class="checklist" style="margin-top: 8px">
                <div
                  v-for="(deliverable, index) in project.deliverables"
                  :key="deliverable"
                  class="check-item"
                >
                  <UCheckbox v-model="progress[projectDeliverableKey(project.id, index)]" />
                  <p>{{ deliverable }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="interview" class="section">
      <div class="section-head">
        <h2 class="section-title">面试题库</h2>
        <p>建议每个问题都能写出 3-5 个关键点。</p>
      </div>
      <div class="task-grid">
        <div v-for="section in interviewBank" :key="section.id" class="phase-card">
          <div class="phase-header">
            <div>
              <h3 class="phase-title">{{ section.title }}</h3>
              <p class="phase-meta">建议定期复盘，形成自己的答案模板。</p>
            </div>
            <div class="phase-progress">
              <UBadge color="orange" variant="subtle">
                {{ getInterviewStats(section).done }}/{{ getInterviewStats(section).total }}
              </UBadge>
              <UProgress :value="getInterviewStats(section).percent" color="orange" />
            </div>
          </div>
          <div class="checklist">
            <div
              v-for="(question, index) in section.questions"
              :key="question"
              class="check-item"
            >
              <UCheckbox v-model="progress[interviewKey(section.id, index)]" />
              <p>{{ question }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="jobs" class="section">
      <div class="section-head">
        <h2 class="section-title">求职清单</h2>
        <p>按清单准备材料，适配远程岗位。</p>
      </div>
      <div class="task-grid">
        <div v-for="group in jobChecklist" :key="group.id" class="phase-card">
          <div class="phase-header">
            <div>
              <h3 class="phase-title">{{ group.title }}</h3>
              <p class="phase-meta">逐条完成，便于跟踪。</p>
            </div>
            <div class="phase-progress">
              <UBadge color="orange" variant="subtle">
                {{ getJobStats(group).done }}/{{ getJobStats(group).total }}
              </UBadge>
              <UProgress :value="getJobStats(group).percent" color="orange" />
            </div>
          </div>
          <div class="checklist">
            <div v-for="(item, index) in group.items" :key="item" class="check-item">
              <UCheckbox v-model="progress[jobKey(group.id, index)]" />
              <p>{{ item }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="milestones" class="section">
      <h2 class="section-title">里程碑提醒</h2>
      <div class="controls">
        <UCard>
          <p class="tag">第 1 个月</p>
          <ul class="timeline">
            <li>搭建以太坊完整心智模型，能解释交易生命周期。</li>
            <li>读懂基础 Solidity 合约，完成至少 3 个小练习。</li>
          </ul>
        </UCard>
        <UCard>
          <p class="tag">第 3 个月</p>
          <ul class="timeline">
            <li>独立完成合约测试与部署，能在测试网验证。</li>
            <li>完成至少 1 个端到端 DApp（合约 + 前端）。</li>
          </ul>
        </UCard>
        <UCard>
          <p class="tag">第 6 个月</p>
          <ul class="timeline">
            <li>完成 2-3 个作品集项目并写好文档。</li>
            <li>准备面试题库与英文自我介绍。</li>
          </ul>
        </UCard>
      </div>
    </section>

    <footer class="footer">
      <p>进度与笔记保存在浏览器本地，可随时继续。</p>
    </footer>
  </UContainer>
</template>
