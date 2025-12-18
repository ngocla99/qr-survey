"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/retroui/Button"
import { toggleSurveyStatus, deleteSurvey } from "@/actions/surveys"

interface ManageActionsProps {
  surveyId: string
  isActive: boolean
}

export function ManageActions({ surveyId, isActive }: ManageActionsProps) {
  const router = useRouter()
  const [isToggling, setIsToggling] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleToggleStatus = async () => {
    setIsToggling(true)
    const result = await toggleSurveyStatus(surveyId, !isActive)
    if (result.success) {
      router.refresh()
    }
    setIsToggling(false)
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    const result = await deleteSurvey(surveyId)
    if (result.success) {
      router.push("/")
    } else {
      setIsDeleting(false)
      alert(result.error || "Failed to delete survey")
    }
  }

  return (
    <div className="flex flex-wrap gap-4">
      <Button
        onClick={handleToggleStatus}
        disabled={isToggling}
        variant="outline"
      >
        {isToggling
          ? "Updating..."
          : isActive
          ? "Deactivate Survey"
          : "Activate Survey"}
      </Button>

      {!showDeleteConfirm ? (
        <Button
          variant="destructive"
          onClick={() => setShowDeleteConfirm(true)}
        >
          Delete Survey
        </Button>
      ) : (
        <div className="flex items-center gap-2 rounded border-2 border-red-500 bg-red-50 p-2">
          <span className="text-sm font-bold text-red-700">
            Are you sure? This cannot be undone.
          </span>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Confirm Delete"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDeleteConfirm(false)}
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  )
}
