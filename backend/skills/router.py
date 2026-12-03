from fastapi import APIRouter, Depends, Query

from controllers.auth_controller import get_current_user
from skills import directory as expert_controller

# ต้องล็อกอินก่อนถึงจะค้นได้ ทะเบียนนักวิจัยไม่ควรเปิดให้ใครก็ดึงผ่านเซิร์ฟเวอร์เรา
router = APIRouter(prefix="/api/experts", tags=["experts"], dependencies=[Depends(get_current_user)])


@router.get("/search")
def search(q: str = Query(..., min_length=2), limit: int = Query(10, ge=1, le=50)):
    """ค้นรายชื่อนักวิจัยจากชื่อบางส่วน ใช้ตอนผู้ใช้พิมพ์ชื่อไม่ครบ"""
    return {"query": q, "results": expert_controller.search_experts(q, limit)}


@router.get("/lookup")
def lookup(name: str = Query(..., min_length=2)):
    """หาชื่อแล้วดึงผลงานให้ในคำขอเดียว ถ้าชื่อกำกวมจะคืนรายชื่อให้เลือกแทน"""
    return expert_controller.lookup_by_name(name)


@router.get("/{users_id}")
def get_expert(users_id: int):
    """ผลงานทั้งหมดของนักวิจัยรายนี้"""
    return expert_controller.get_expert_portfolio(users_id)
