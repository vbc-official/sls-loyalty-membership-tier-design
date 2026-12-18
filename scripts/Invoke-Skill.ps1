<#
.SYNOPSIS
PowerShell runner for standalone skill repository sls-loyalty-membership-tier-design.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sls-loyalty-membership-tier-design'
)

$ErrorActionPreference = 'Stop'
$SkillId = '197'
$SkillSlug = 'sls-loyalty-membership-tier-design'
$RepoUrl = 'https://github.com/vbc-official/sls-loyalty-membership-tier-design.git'

$RequiredInputs = @(
    @{ Field = 'Biên lợi nhuận gộp & Giá trị đơn TB (AOV)'; Detail = 'Tỷ lệ lợi nhuận gộp trung bình để xác định ngân sách hoàn điểm (Cashback/Reward Rate) an toàn.' },
    @{ Field = 'Tần suất mua lại tự nhiên'; Detail = 'Chu kỳ mua trung bình của khách hàng (hàng tuần, hàng tháng, hay hàng quý).' },
    @{ Field = 'Phân bố chi tiêu khách hàng'; Detail = 'Mức chi tiêu tích lũy theo phân vị 50%, 80%, 95% để đặt ngưỡng lên hạng hợp lý.' },
    @{ Field = 'Hệ thống vận hành'; Detail = 'Phần mềm POS, CRM hoặc Zalo Mini App dùng để ghi nhận điểm và quản lý hạng thẻ.' }
)
$Checklist = @(
    'Bảng thiết kế Cấu trúc Hạng thành viên (Ngưỡng lên hạng, Điều kiện duy trì, Quyền lợi Hard & Soft).',
    'Bảng tính Tài chính Loyalty (Reward Rate, Chi phí dự kiến, Điểm hòa vốn LTV).',
    'Luồng kịch bản tự động nhắc lên hạng, chúc mừng sinh nhật và nhắc điểm sắp hết hạn.',
    'Bộ Thể lệ chương trình thành viên công khai minh bạch và tuân thủ quy định.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)'
            Category = 'Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
