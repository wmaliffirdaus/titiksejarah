# EDU PUBLISH: what Claude does after every finished video

Applies to Titik Sejarah (TS), Ruang Mengira (RM) and Sains Beyond (SB).
Owner works only from an Android phone. Never publish without the owner's approval.

## 1. Prepare (status DRAFT)
python3 edu_publish.py prepare --brand TS --tingkatan 4 --bab 1 --episode 2 \
  --topic "Konsep Negara" --title "..." --video final.mp4 --thumbnail cover.png \
  --caption-file caption.txt --hashtags "#TitikSejarah #SejarahSPM" [--unsure "reason"]

- Brand/Tingkatan/Bab are checked against registry.json (actual KSSM chapter folders).
  Anything unknown, or --unsure, => status REVIEW REQUIRED, folder EDUCATIONAL CONTENT/REVIEW REQUIRED,
  no Zernio post, and tell the owner.
- Same video (SHA-256) already in the ledger => DUPLICATE, stops.
- Name taken by another video => _V2, _V3 (never overwrite).
- Checks 9:16, 3 s-10 min, caption <= 2200 chars, fast start (remuxes a copy if needed).
- Output: staging folder in /home/claude/edu_publish_staging/<KEY>/ + a plan (JSON).
  Staging MUST be under /home/claude: Drive uploads by file reference are refused from /mnt/project-files,
  and binary files copied through that mount came back altered.

## 2. Drive (Google Drive connector)
- Search the target folder first (parentId) for the KEY; if present, stop (duplicate).
- create_file for THUMBNAIL.png and METADATA.md with base64Content = sha256:<hash>:<path>,
  disableConversionToGoogleType = true, parentId from the plan.
- MP4: the Drive connector refuses requests over 10 MB (about 7.5 MB of file). Videos are usually larger.
  Use the route the owner chose (see README: "MP4 to Drive"). Until then the MP4 stays in Zernio + staging,
  and the metadata says so.

## 3. Zernio (status READY FOR APPROVAL)
- media_get_media_presigned_url (video/mp4 and image/png), then
  python3 edu_publish.py put "<uploadUrl>" <file> <content-type>   (4 tries with backoff)
- validate_media on the publicUrl.
- accounts_list: confirm the account id in the plan belongs to the brand's TikTok username. Never guess.
- Create a Zernio DRAFT (call_tool posts_create_post, is_draft true) with media_items = the video publicUrl,
  platforms = [{tiktok, accountId}], content = full caption, external_id = KEY,
  idempotency_key = plan.idempotency_key (safe retries, no double posts).
  A draft never publishes on its own.
- record: python3 edu_publish.py record KEY --status "READY FOR APPROVAL" --zernio-post-id <id> --drive thumbnail=<id> metadata=<id>
- update_file description of the Drive files with the line `record` prints.

## 4. Approval (owner)
Owner opens the draft in Zernio (zernio.com in the phone browser), checks video, cover, caption,
hashtags and account, then picks a time and schedules it. Or the owner tells Claude in chat
"approve KEY at <time>" and Claude schedules that draft at that time (that message is the approval).
TikTok business accounts publish videos PUBLIC only (Zernio rejects other privacy levels).

## 5. Status sync (PUBLISHED / FAILED)
posts_get / posts_list(status=published|failed) -> record KEY --status PUBLISHED --tiktok-url <url>
(or FAILED / RETRY REQUIRED with the reason), then update the Drive descriptions.
Only write PUBLISHED when Zernio reports the post published with a platformPostUrl.
Failed: posts_retry after the owner agrees; the MP4 always stays in Drive/staging, never deleted.

## Ledger and log
/mnt/project-files/publish-system/ledger.json and ACTIVITY_LOG.md (shared by every thread in the project).
