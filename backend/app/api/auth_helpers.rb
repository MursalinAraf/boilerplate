# app/api/auth_helpers.rb
module AuthHelpers
  SECRET = Rails.application.secret_key_base

  def encode_token(payload)
    JWT.encode(payload, SECRET)
  end

  def decode_token(token)
    JWT.decode(token, SECRET)[0]
  rescue
    nil
  end

  def current_user
    return unless headers['Authorization']
    token = headers['Authorization'].split(' ').last
    decoded = decode_token(token)
    User.find_by(id: decoded['user_id']) if decoded
  end

  def authenticate!
    error!({ error: 'Unauthorized' }, 401) unless current_user
  end
end
