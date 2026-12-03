"""สกิลค้นนักวิจัยจากฐานข้อมูลผู้เชี่ยวชาญ มหาวิทยาลัยราชภัฏอุตรดิตถ์

config.py     ค่าคงที่และทะเบียนคำสั่ง
directory.py  เรียก API ล้างข้อมูล แคช และค้นหา
education.py  แยกชื่อวุฒิกับสาขาออกจากช่อง course ที่ต้นทางกรอกรวมกันมา
commands.py   แปลคำสั่ง /user /research ที่ผู้ใช้พิมพ์
doc_skills.py สกิลเอกสาร /summarize /proofread /translate /format
prompts.py    ประกอบข้อความส่งให้ AI
router.py     endpoint /api/experts
"""
from skills.commands import (
    describe_selected_skills,
    parse_expert_command,
    resolve_command_groups,
    selected_section_commands,
)
from skills.config import DOC_COMMANDS, EXPERT_COMMANDS, NAME_COMMANDS, UNIT_COMMANDS, WORK_GROUPS
from skills.directory import (
    get_expert_portfolio,
    load_directory,
    lookup_by_name,
    related_works_for_title,
    search_by_unit,
    search_experts,
)
from skills.doc_skills import build_doc_skill_context, parse_doc_command
from skills.education import sort_education, split_course
from skills.prompts import (
    build_expert_context,
    build_form_source_context,
    build_project_title_context,
    build_proposal_style_context,
    build_team_source_context,
    format_education_for_prompt,
    format_portfolio_for_prompt,
)

__all__ = [
    "build_doc_skill_context",
    "build_expert_context",
    "build_form_source_context",
    "build_team_source_context",
    "build_project_title_context",
    "build_proposal_style_context",
    "format_education_for_prompt",
    "format_portfolio_for_prompt",
    "sort_education",
    "split_course",
    "parse_doc_command",
    "parse_expert_command",
    "resolve_command_groups",
    "describe_selected_skills",
    "selected_section_commands",
    "get_expert_portfolio",
    "load_directory",
    "lookup_by_name",
    "related_works_for_title",
    "search_by_unit",
    "search_experts",
    "DOC_COMMANDS",
    "EXPERT_COMMANDS",
    "NAME_COMMANDS",
    "UNIT_COMMANDS",
    "WORK_GROUPS",
]
