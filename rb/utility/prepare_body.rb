# Openverse SDK utility: prepare_body
require_relative 'media'
module OpenverseUtilities
  PrepareBody = ->(ctx) {
    return nil unless ctx.op.input == "data"
    return OpenverseUtilities.raw_body(ctx.reqdata) if OpenverseUtilities.raw_request?(ctx.point)
    ctx.utility.transform_request.call(ctx)
  }
end
